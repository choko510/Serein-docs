"""Independent synthetic byte-cache probe, NOT a client benchmark."""
import hashlib, json, math, os, platform, statistics, subprocess, sys, time
from collections import OrderedDict
from pathlib import Path
import psutil

SIZE = 512 * 1024
TRACE = list(range(64)) + list(range(56, 64)) * 8 + list(range(8))

def child(cap):
    cache = OrderedDict(); hits = 0; digest = hashlib.sha256(); peak = 0
    proc = psutil.Process(); samples = []; start = time.process_time_ns()
    def sample(phase):
        m = proc.memory_full_info()
        samples.append(dict(phase=phase, rss=m.rss, pss=getattr(m,'pss',None), uss=getattr(m,'uss',None), pid=proc.pid, created=proc.create_time()))
    sample('idle')
    for k in TRACE:
        if k in cache:
            hits += 1; cache.move_to_end(k)
        else:
            while (len(cache)+1)*SIZE > cap:
                cache.popitem(last=False)
            cache[k] = bytes([k])*SIZE
        digest.update(cache[k]); peak = max(peak,len(cache)*SIZE)
        sample('active')
    cpu = time.process_time_ns()-start
    sample('steady'); cache.clear(); sample('post0'); time.sleep(.1); sample('post100ms')
    print(json.dumps(dict(cap=cap, hits=hits, trace_count=len(TRACE), digest=digest.hexdigest(), payload_peak=peak,cpu_ns=cpu,samples=samples)))

def main(out):
    rows=[]
    for i in range(5):
        for cap in ([32,8] if i%2==0 else [8,32]):
            result=json.loads(subprocess.check_output([sys.executable,__file__,'child',str(cap*1024*1024)]))
            result.update(pair=i+1,arm='baseline' if cap==32 else 'bounded'); rows.append(result)
    expected=hashlib.sha256(b''.join(bytes([k])*SIZE for k in TRACE)).hexdigest()
    assert all(r['digest']==expected and r['trace_count']==len(TRACE) and r['payload_peak']<=r['cap'] for r in rows)
    def stats(xs):
        return dict(median=statistics.median(xs),p95=sorted(xs)[math.ceil(.95*len(xs))-1],min=min(xs),max=max(xs),stdev=statistics.stdev(xs))
    summary={}
    for arm in ('baseline','bounded'):
        rs=[r for r in rows if r['arm']==arm]
        summary[arm]={'payload_peak':stats([r['payload_peak'] for r in rs]),'hits':stats([r['hits'] for r in rs]),'cpu_ns_including_sampling':stats([r['cpu_ns'] for r in rs])}
        for metric in ('rss','pss','uss'):
            for phase in ('peak','steady','post0','post100ms'):
                groups=[[s[metric] for s in r['samples'] if phase=='peak' or s['phase']==phase] for r in rs]
                summary[arm][metric+'_'+phase]=stats([max(g) for g in groups]) if all(all(v is not None for v in g) for g in groups) else None
    evidence=dict(scope='synthetic Python payload only; not R08 trial',environment=dict(os=platform.platform(),python=sys.version,psutil=psutil.__version__,logical_cpus=os.cpu_count(),gpu='not measured'),source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),fixture_sha256=expected,rows=rows,summary=summary)
    Path(out).write_text(json.dumps(evidence,indent=2),encoding='utf8'); print(json.dumps({k:v for k,v in evidence.items() if k!='rows'},indent=2))

if __name__=='__main__':
    if sys.argv[1]=='child': child(int(sys.argv[2]))
    else: main(sys.argv[1])
