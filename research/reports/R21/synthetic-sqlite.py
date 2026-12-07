import sqlite3, time, statistics, platform, hashlib, sys
N=500; SIZE=7521; UPDATES=200

def trial(delta):
 c=sqlite3.connect(':memory:'); c.execute('create table messages (id integer primary key, payload blob not null)'); c.executemany('insert into messages values (?,?)', ((i,bytes([i%251])*SIZE) for i in range(N)));c.commit()
 t=time.perf_counter_ns()
 for k in range(UPDATES):
  i=(k*37)%N; payload=bytes([(k+97)%251])*SIZE
  with c:
   if delta:
    total=c.execute('select sum(length(payload)) from messages where id != ?', (i,)).fetchone()[0]+len(payload)
    if total <= 4*1024*1024:
     old=c.execute('select payload from messages where id=?',(i,)).fetchone()[0]; assert len(old)==SIZE
    else: raise AssertionError('fallback not expected')
   else:
    rows=c.execute('select id,payload from messages order by id').fetchall();total=sum(len(row[1]) for row in rows);assert total<=4*1024*1024
   c.execute('update messages set payload=? where id=?',(payload,i))
 ms=(time.perf_counter_ns()-t)/1e6
 h=hashlib.sha256()
 for i,p in c.execute('select id,payload from messages order by id'):h.update(i.to_bytes(4,'little'));h.update(p)
 c.close();return ms,h.hexdigest()
trial(False);trial(True)
r={False:[],True:[]};digests=set()
for i in range(5):
 for a in (False,True) if i%2==0 else (True,False):
  ms,d=trial(a);r[a].append(ms);digests.add(d)
assert len(digests)==1
print(platform.platform(),sys.version.split()[0],sqlite3.sqlite_version)
for a,v in r.items():print(a,[round(x,3) for x in v],statistics.median(v))
print('digest',digests.pop())
