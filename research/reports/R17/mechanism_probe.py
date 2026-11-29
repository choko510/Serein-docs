"""Synthetic positive controls, not client measurements."""
import hashlib, json, os, sys, time, statistics, subprocess, platform, io
from pathlib import Path
import psutil
from PIL import Image, ImageChops, ImageStat
CASES=['offscreen','decode','lazy','repaint','worker','shared','allocation']
SIZE=512*1024
def block(k): return bytes([k%251])*SIZE
def sha(b): return hashlib.sha256(b).hexdigest()
def child(case, opt):
 p=psutil.Process(); trace=[]; out={}; h=hashlib.sha256(); start=time.process_time_ns()
 def mark(phase):
  rows=[]
  for q in [p]+p.children(recursive=True):
   m=q.memory_full_info(); c=q.cpu_times(); rows.append(dict(pid=q.pid,created=q.create_time(),pss=m.pss,rss=m.rss,uss=m.uss,cpu=c.user+c.system))
  trace.append(dict(phase=phase,rows=rows,**{k:sum(x[k] for x in rows) for k in ['pss','rss','uss']}))
 mark('idle')
 if case=='offscreen':
  cache={}; hits=0
  for offset in [0,8,16,24]*2:
   visible=range(offset,offset+8)
   if opt:cache={k:v for k,v in cache.items() if k in visible}
   for k in visible:
    if k in cache:hits+=1
    else:cache[k]=block(k)
    h.update(cache[k])
   mark('active')
  out['hits']=hits; mark('steady'); cache.clear()
 elif case=='decode':
  # Deterministic synthetic image; same source in each arm. Full-size output exact.
  src=Image.effect_mandelbrot((1920,1080),(-2,-1.2,1,1.2),40).convert('RGB'); buf=io.BytesIO();src.save(buf,format='JPEG',quality=85); jpeg=buf.getvalue();del src,buf
  refs=[];maes=[]
  for i in range(6):
   ref=Image.open(io.BytesIO(jpeg));ref.load();expected=ref.resize((320,180),Image.Resampling.LANCZOS)
   im=Image.open(io.BytesIO(jpeg))
   if opt: im.draft('RGB',(320,180))
   im.load();thumb=im.resize((320,180),Image.Resampling.LANCZOS)
   maes.append(sum(ImageStat.Stat(ImageChops.difference(expected,thumb)).mean)/3)
   refs.append(thumb if opt else im);h.update(expected.tobytes());del ref,expected,im,thumb;mark('active')
  full=Image.open(io.BytesIO(jpeg));full.load();out['full_digest']=sha(full.tobytes());del full
  out['thumbnail_mae']=max(maes);mark('steady');refs.clear()
 elif case=='lazy':
  data=None if opt else bytearray(b'X')*(24*1024*1024);mark('before_use');t=time.perf_counter_ns()
  if data is None:data=bytearray(b'X')*(24*1024*1024)
  h.update(data);out['first_use_ns']=time.perf_counter_ns()-t;mark('active');mark('steady');del data
 elif case=='repaint':
  draws=0
  for i in range(300):
   if not opt or i%3==0:
    result=hashlib.sha256(block(i)).digest();draws+=1
    if i%3==0:h.update(result)
  out['draws']=draws;mark('active');mark('steady')
 elif case=='worker':
  w=subprocess.Popen([sys.executable,__file__,'worker'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
  try:
   value=w.stdout.readline().strip();assert value==sha(b'X'*(24*1024*1024));h.update(value.encode());mark('active')
   if opt:w.stdin.write('stop\n');w.stdin.flush();assert w.wait(10)==0
   mark('steady');out['worker_alive_after_work']=int(w.poll() is None)
  finally:
   if w.poll() is None:w.stdin.write('stop\n');w.stdin.flush();assert w.wait(10)==0
   w.stdin.close();w.stdout.close()
 elif case=='shared':
  source=[block(k) for k in range(32)]; copies=[]
  for i in range(3):copies.append(list(source) if opt else [memoryview(x).tobytes() for x in source]);mark('active')
  for view in copies:
   for b in view:h.update(b)
  del view,b;mark('steady');copies.clear();source.clear()
 elif case=='allocation':
  scratch=bytearray(SIZE) if opt else None
  for i in range(96):
   b=block(i)
   if opt:scratch[:]=b;h.update(scratch)
   else:h.update(bytearray(b))
   if i%8==0:mark('active')
  out['scratch_allocations']=1 if opt else 96;mark('steady');del scratch,b
 mark('post0');time.sleep(.05);mark('post50ms')
 return dict(case=case,arm='candidate' if opt else 'baseline',output_sha256=h.hexdigest(),metrics=out,trace=trace,cpu_ns=time.process_time_ns()-start)
def stat(v):return dict(n=len(v),median=statistics.median(v),p95=max(v),min=min(v),max=max(v),stdev=statistics.stdev(v))
def main(path):
 rows=[];summary={}
 for case in CASES:
  for pair in range(5):
   for opt in ([0,1] if pair%2==0 else [1,0]):
    r=json.loads(subprocess.check_output([sys.executable,__file__,'child',case,str(opt)]));r['pair']=pair+1;rows.append(r)
  rs=[r for r in rows if r['case']==case];assert len({r['output_sha256'] for r in rs})==1
  if case=='decode':assert len({r['metrics']['full_digest'] for r in rs})==1
  summary[case]={}
  for arm in ['baseline','candidate']:
   group=[r for r in rs if r['arm']==arm];s={}
   for metric in ['pss','rss','uss']:
    for phase in ['peak','idle','before_use','steady','post0','post50ms']:
     vs=[[t[metric] for t in r['trace'] if phase=='peak' or t['phase']==phase] for r in group]
     if all(vs):s[metric+'_'+phase]=stat([max(v) for v in vs])
   s['cpu_ns']=stat([r['cpu_ns'] for r in group])
   for k,v in group[0]['metrics'].items():
    if isinstance(v,(float,int)):s[k]=stat([r['metrics'][k] for r in group])
   summary[case][arm]=s
 evidence=dict(scope='synthetic controls, not R08 client measurements',source_sha256=sha(Path(__file__).read_bytes()),environment=dict(os=platform.platform(),python=platform.python_version(),psutil=psutil.__version__,pillow=Image.__version__,cpus=os.cpu_count()),summary=summary,trials=rows)
 Path(path).write_text(json.dumps(evidence,indent=2));print(json.dumps({k:{a:{m:round(v['median'],3) for m,v in s.items() if m in ['pss_peak','pss_steady','pss_before_use','pss_post50ms','cpu_ns','hits','draws','first_use_ns','thumbnail_mae','worker_alive_after_work','scratch_allocations']} for a,s in arms.items()} for k,arms in summary.items()},indent=2))
if __name__=='__main__':
 if sys.argv[1]=='worker':
  data=bytearray(b'X')*(24*1024*1024);print(sha(data),flush=True);assert sys.stdin.readline().strip()=='stop'
 elif sys.argv[1]=='child':print(json.dumps(child(sys.argv[2],bool(int(sys.argv[3])))))
 else:main(sys.argv[1])
