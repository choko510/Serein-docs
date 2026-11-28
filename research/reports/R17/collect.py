"""Advisory external collector for approved OFFLINE commands. Not R08 schema.
Polling misses short-lived children and GPU. Linux wait4 captures waited-process CPU and single-process high-water RSS, not tree peak. Never a pass gate.
"""
import argparse, hashlib, json, math, os, platform, re, statistics, subprocess, time
from pathlib import Path
import psutil

def validate_replay(mode, stdout):
    if mode is None: return 'unverified'
    if mode == 'default':
        m=re.fullmatch(r'Synthetic reducer replay: 100000 events in (.+?); retained timeline (\d+)\.\.(\d+) estimated bytes, (\d+) records\. This is not process RSS, UI frame time, or live compatibility\.\s*',stdout)
        good=bool(m and 0<int(m[2])<=int(m[3])<=4*1024*1024 and int(m[4])==500)
    elif mode == 'wide':
        m=re.fullmatch(r'Synthetic wide-channel reducer: 10000 messages into the last of 20001 channels in (.+?); (\d+) retained records / (\d+) estimated bytes\. Excludes startup, RSS, UI and live compatibility\.\s*',stdout)
        good=bool(m and int(m[2])==500 and 0<int(m[3])<=4*1024*1024)
    elif mode == 'soak':
        m=re.fullmatch(r'Synthetic lifecycle soak: (\d+) passes, (\d+) channel visits, (\d+) live inserts in (.+?); row-pressure visits (\d+), byte-pressure visits (\d+), logout cycles (\d+)\. Steady retained history estimates: small (.+?), large (.+?) bytes\. No network, storage, renderer or audio devices; not process RSS, native scrolling or live compatibility\.\s*',stdout)
        good=bool(m and int(m[1])>=3 and int(m[2])>0 and int(m[3])==int(m[2])*600 and int(m[5])+int(m[6])==int(m[2]) and int(m[7])>0)
    else: raise ValueError(mode)
    return 'native_replay_contract_pass' if good else 'native_replay_contract_fail'

def run(command, out, timeout, mode=None):
    start=time.monotonic_ns(); seen={}; samples=[]; missing=0; usage=None
    with open(out/'stdout.log','wb') as stdout, open(out/'stderr.log','wb') as stderr:
        p=subprocess.Popen(command,stdout=stdout,stderr=stderr)
        try: root=psutil.Process(p.pid)
        except psutil.Error: root=None; missing+=1
        expired=False
        def poll(block=False):
            nonlocal usage
            if p.returncode is not None: return p.returncode
            if platform.system()=='Linux':
                pid, status, ru=os.wait4(p.pid,0 if block else os.WNOHANG)
                if pid:
                    usage=ru; p.returncode=os.waitstatus_to_exitcode(status)
                return p.returncode
            return p.wait() if block else p.poll()
        try:
            while poll() is None:
                if (time.monotonic_ns()-start)/1e9>timeout:
                    expired=True; break
                tick=[]
                try: processes=[root]+root.children(recursive=True) if root else []
                except psutil.Error: processes=[]; missing+=1
                for q in processes:
                    try:
                        ident=(q.pid,q.create_time()); m=q.memory_full_info(); cpu=q.cpu_times()
                        row=dict(pid=ident[0],created=ident[1],rss=m.rss,pss=getattr(m,'pss',None),uss=getattr(m,'uss',None),private_commit=getattr(m,'private',None),cpu_seconds=cpu.user+cpu.system)
                        seen[ident]=q; tick.append(row)
                    except psutil.Error: missing+=1
                def total(key):
                    return sum(x[key] for x in tick) if tick and all(x[key] is not None for x in tick) else None
                samples.append(dict(t_ns=time.monotonic_ns()-start,processes=tick,rss=total('rss'),pss=total('pss'),uss=total('uss'),private_commit=total('private_commit')))
                time.sleep(.005)
        finally:
            if p.returncode is None:
                # Avoid Popen.kill's internal poll/reap on Linux.
                if platform.system()=='Linux':
                    try: os.kill(p.pid,9)
                    except ProcessLookupError: pass
                else: p.kill()
                poll(block=True)
            for ident,q in seen.items():
                try:
                    if q.create_time()==ident[1] and q.is_running(): q.kill()
                except psutil.Error: pass
    elapsed=time.monotonic_ns()-start
    cpu=(usage.ru_utime+usage.ru_stime) if usage else None
    functional=validate_replay(mode,(out/'stdout.log').read_text(errors='replace'))
    if p.returncode!=0 or expired: functional='native_replay_contract_fail'
    return dict(exit_code=p.returncode,timeout=expired,elapsed_ns=elapsed,missing_samples=missing,samples=samples,process_tree_complete=False,final_cpu_complete=False,waited_cpu_seconds=cpu,waited_cpu_one_core_pct=100*cpu/(elapsed/1e9) if cpu is not None else None,waited_maxrss_bytes=usage.ru_maxrss*1024 if usage else None,gpu='unsupported',functional_status=functional)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--out',required=True,type=Path)
    parser.add_argument('--timeout',type=int,default=120)
    parser.add_argument('--runs',type=int,default=5)
    parser.add_argument('--replay-mode',choices=['default','wide','soak'])
    parser.add_argument('command',nargs=argparse.REMAINDER)
    a=parser.parse_args(); command=a.command
    if command and command[0]=='--': command=command[1:]
    if not command or a.runs<5: parser.error('command and >=5 runs required')
    a.out.mkdir(parents=True,exist_ok=False)
    rows=[]
    for i in range(a.runs):
        d=a.out/str(i+1); d.mkdir()
        row=run(command,d,a.timeout,a.replay_mode)
        row['trial']=i+1
        (d/'samples.json').write_text(json.dumps(row))
        rows.append(row)
    summary={}
    for key in ('rss','pss','uss','private_commit'):
        vals=[max(s[key] for s in r['samples'] if s[key] is not None) for r in rows if any(s[key] is not None for s in r['samples'])]
        summary[key]=dict(n=len(vals),median=statistics.median(vals),p95=sorted(vals)[math.ceil(.95*len(vals))-1],stdev=statistics.stdev(vals) if len(vals)>1 else None) if vals else None
    for key in ('waited_cpu_seconds','waited_cpu_one_core_pct','waited_maxrss_bytes','elapsed_ns'):
        vals=[r[key] for r in rows if r[key] is not None]
        summary[key]=dict(n=len(vals),median=statistics.median(vals),p95=sorted(vals)[math.ceil(.95*len(vals))-1],stdev=statistics.stdev(vals) if len(vals)>1 else None) if vals else None
    (a.out/'summary.json').write_text(json.dumps(dict(scope='advisory sampled peak only',platform=platform.platform(),python=platform.python_version(),psutil=psutil.__version__,logical_cpus=os.cpu_count(),command=command,executable_sha256=hashlib.sha256(Path(command[0]).read_bytes()).hexdigest(),summary=summary,exits=[r['exit_code'] for r in rows],timeouts=[r['timeout'] for r in rows],functional_status=[r['functional_status'] for r in rows]),indent=2))
    if any(r['exit_code']!=0 or r['timeout'] or r['functional_status']=='native_replay_contract_fail' for r in rows): raise SystemExit(1)
if __name__=='__main__': main()
