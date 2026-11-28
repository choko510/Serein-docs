"""Advisory external collector for approved OFFLINE commands. Not R08 schema.
Polling misses short-lived children, GPU and final per-PID CPU. Never a pass gate.
"""
import argparse, hashlib, json, math, os, platform, statistics, subprocess, time
from pathlib import Path
import psutil

def run(command, out, timeout):
    start=time.monotonic_ns(); seen={}; samples=[]; missing=0
    with open(out/'stdout.log','wb') as stdout, open(out/'stderr.log','wb') as stderr:
        p=subprocess.Popen(command,stdout=stdout,stderr=stderr)
        root=psutil.Process(p.pid)
        expired=False
        try:
            while p.poll() is None:
                if (time.monotonic_ns()-start)/1e9>timeout:
                    expired=True; break
                tick=[]
                try: processes=[root]+root.children(recursive=True)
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
                time.sleep(.02)
        finally:
            if p.poll() is None: p.kill()
            p.wait()
            # Identity-checked best-effort cleanup; an escaped child is not proven absent.
            for ident,q in seen.items():
                try:
                    if q.create_time()==ident[1] and q.is_running(): q.kill()
                except psutil.Error: pass
    return dict(exit_code=p.returncode,timeout=expired,elapsed_ns=time.monotonic_ns()-start,missing_samples=missing,samples=samples,process_tree_complete=False,final_cpu_complete=False,gpu='unsupported',functional_status='unverified')

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--out',required=True,type=Path)
    parser.add_argument('--timeout',type=int,default=120)
    parser.add_argument('--runs',type=int,default=5)
    parser.add_argument('command',nargs=argparse.REMAINDER)
    a=parser.parse_args(); command=a.command
    if command and command[0]=='--': command=command[1:]
    if not command or a.runs<5: parser.error('command and >=5 runs required')
    a.out.mkdir(parents=True,exist_ok=False)
    rows=[]
    for i in range(a.runs):
        d=a.out/str(i+1); d.mkdir()
        row=run(command,d,a.timeout)
        row['trial']=i+1
        (d/'samples.json').write_text(json.dumps(row))
        rows.append(row)
    summary={}
    for key in ('rss','pss','uss','private_commit'):
        vals=[max(s[key] for s in r['samples'] if s[key] is not None) for r in rows if any(s[key] is not None for s in r['samples'])]
        summary[key]=dict(n=len(vals),median=statistics.median(vals),p95=sorted(vals)[math.ceil(.95*len(vals))-1],stdev=statistics.stdev(vals) if len(vals)>1 else None) if vals else None
    (a.out/'summary.json').write_text(json.dumps(dict(scope='advisory sampled peak only',platform=platform.platform(),python=platform.python_version(),psutil=psutil.__version__,logical_cpus=os.cpu_count(),command=command,executable_sha256=hashlib.sha256(Path(command[0]).read_bytes()).hexdigest(),summary=summary,exits=[r['exit_code'] for r in rows],timeouts=[r['timeout'] for r in rows],functional_status='unverified'),indent=2))
    if any(r['exit_code']!=0 or r['timeout'] for r in rows): raise SystemExit(1)
if __name__=='__main__': main()
