"""Independent *reference fixture*, not the R11-B implementation. HMAC keys are public fixture constants; SQLite tests only local atomic semantics."""
import sqlite3, tempfile, pathlib, hashlib, hmac, json, threading, subprocess, sys, os
def canon(x):return json.dumps(x,sort_keys=True,separators=(',',':')).encode()
def sign(x,key=b'fixture-key'):return hmac.new(key,canon(x),hashlib.sha256).hexdigest()
states=['UPSTREAM_PINNED','ISOLATED_BOOTSTRAP','SECURITY_REMEDIATION','SECURE_CANDIDATE','APPROVED_PRODUCT_BASELINE','EXTENDED_CANDIDATE','RELEASE_CANDIDATE','RELEASE_APPROVED']
needs=[{'isolation','work'},{'schema'},{'security'},{'security','baseline'},{'boundary'},{'final'},{'final','publish'}]
approval={'work','baseline','publish'}
def make(subject,nonce,ctx):
 r={'subject':subject,'nonce':nonce,'context':ctx,'issuer':'human' if subject in approval else 'runner','expires':2000,'exit':0};return dict(r,sig=sign(r))
def db(path):
 c=sqlite3.connect(path,timeout=5,isolation_level=None);c.execute('PRAGMA busy_timeout=5000');return c
def advance(path,expected,to,ctx,receipts,crash=False):
 c=db(path)
 try:
  c.execute('BEGIN IMMEDIATE')
  state,gen,stored=c.execute('SELECT state,gen,context FROM state').fetchone()
  assert state==expected and states.index(to)==states.index(state)+1 and stored==canon(ctx).decode()
  assert set(ctx)=={'repo','commit','scope','policy'} and all(type(v)==str and v for v in ctx.values())
  req=needs[states.index(state)]
  assert set(receipts)==req
  for gate,r in receipts.items():
   payload={k:v for k,v in r.items() if k!='sig'}
   assert hmac.compare_digest(r['sig'],sign(payload)) and r['subject']==gate and r['context']==ctx and r['expires']>1000 and r['exit']==0
   assert r['issuer']==('human' if gate in approval else 'runner')
   if gate in approval:c.execute('INSERT INTO spent VALUES(?)',(r['nonce'],))
  c.execute('UPDATE state SET state=?,gen=?',(to,gen+1))
  if crash:raise RuntimeError('injected precommit crash')
  c.commit();return True
 except (AssertionError,sqlite3.IntegrityError,RuntimeError):
  c.rollback();return False
 finally:c.close()
def lease(path,resource,owner,base,policy,manifest,now,expiry):
 c=db(path)
 try:
  c.execute('BEGIN IMMEDIATE')
  state=c.execute('SELECT base,policy,manifest FROM head').fetchone()
  assert state==(base,policy,manifest)
  prior=c.execute('SELECT owner,expiry FROM leases WHERE resource=?',(resource,)).fetchone()
  assert prior is None or prior[1]<=now
  c.execute('INSERT OR REPLACE INTO leases VALUES(?,?,?,?,?,?)',(resource,owner,base,policy,manifest,expiry));c.commit();return True
 except (AssertionError,sqlite3.IntegrityError):c.rollback();return False
 finally:c.close()
def valid_lease(path,res,owner,now):
 c=db(path)
 try:
  l=c.execute('SELECT owner,base,policy,manifest,expiry FROM leases WHERE resource=?',(res,)).fetchone();h=c.execute('SELECT base,policy,manifest FROM head').fetchone()
  return bool(l and l[0]==owner and l[1:4]==h and l[4]>now)
 finally:c.close()
with tempfile.TemporaryDirectory() as d:
 path=str(pathlib.Path(d)/'state.db');ctx={'repo':'fixture','commit':'C','scope':'S','policy':'1'}
 c=db(path);c.executescript('CREATE TABLE state(state TEXT,gen INTEGER,context TEXT);CREATE TABLE spent(nonce TEXT PRIMARY KEY);CREATE TABLE head(base TEXT,policy TEXT,manifest TEXT);CREATE TABLE leases(resource TEXT PRIMARY KEY,owner TEXT,base TEXT,policy TEXT,manifest TEXT,expiry INTEGER);');c.execute('INSERT INTO state VALUES(?,?,?)',(states[0],0,canon(ctx).decode()));c.execute("INSERT INTO head VALUES('B','1','M')");c.close()
 rs={g:make(g,g,ctx) for g in set().union(*needs)}; results={}
 batch=lambda i:{g:rs[g] for g in needs[i]}
 results['jump_denied']=not advance(path,states[0],states[2],ctx,batch(0))
 results['missing_human_denied']=not advance(path,states[0],states[1],ctx,{'isolation':rs['isolation']})
 results['wrong_scope_denied']=not advance(path,states[0],states[1],dict(ctx,scope='X'),batch(0))
 results['crash_rolls_back_state_and_nonce']=not advance(path,states[0],states[1],ctx,batch(0),crash=True)
 c=db(path);results['restart_restores_state']=c.execute('SELECT state,gen FROM state').fetchone()==(states[0],0) and c.execute('SELECT COUNT(*) FROM spent').fetchone()[0]==0;c.close()
 barrier=threading.Barrier(2);out=[]
 def race():
  barrier.wait();out.append(advance(path,states[0],states[1],ctx,batch(0)))
 ts=[threading.Thread(target=race) for _ in range(2)]
 for t in ts:t.start()
 for t in ts:t.join()
 results['concurrent_transition_single_winner']=out.count(True)==1
 results['complete_chain']=all(advance(path,states[i],states[i+1],ctx,batch(i)) for i in range(1,7))
 c=db(path);results['final_persisted']=c.execute('SELECT state,gen FROM state').fetchone()==(states[-1],7);results['only_approval_nonces_consumed']=c.execute('SELECT COUNT(*) FROM spent').fetchone()[0]==3;c.close()
 results['downgrade_denied']=not advance(path,states[-1],states[0],ctx,batch(0))
 results['lease_first']=lease(path,'LOCK','one','B','1','M',100,110)
 results['lease_overlap_denied']=not lease(path,'LOCK','two','B','1','M',105,115)
 results['lease_timeout_takeover']=lease(path,'LOCK','two','B','1','M',110,120)
 results['old_owner_fenced']=not valid_lease(path,'LOCK','one',111)
 results['new_owner_valid']=valid_lease(path,'LOCK','two',111)
 results['expired_lease_denied']=not valid_lease(path,'LOCK','two',120)
 results['stale_base_denied']=not lease(path,'CI','three','old','1','M',120,130)
 c=db(path);c.execute("UPDATE head SET manifest='M2'");c.close()
 results['manifest_drift_fences']=not valid_lease(path,'LOCK','two',111)
 # Ordinary FF push accepts an intervening ancestor; an exact CAS must not.
 bare=pathlib.Path(d)/'remote.git';local=pathlib.Path(d)/'local'
 def git(*a,cwd=None,ok=True):
  p=subprocess.run(['git',*map(str,a)],cwd=cwd,text=True,capture_output=True)
  if ok and p.returncode:raise RuntimeError(p.stderr)
  return p
 git('init','--bare','-q',bare);git('init','-q','-b','main',local);git('config','user.name','fixture',cwd=local);git('config','user.email','fixture@example.invalid',cwd=local)
 def commit(value):
  (local/'file').write_text(value);git('add','file',cwd=local);git('commit','-qm',value,cwd=local);return git('rev-parse','HEAD',cwd=local).stdout.strip()
 b=commit('B');mid=commit('mid');final=commit('C');git('push',bare,b+':refs/heads/main',cwd=local);git('push',bare,mid+':refs/heads/main',cwd=local)
 results['ordinary_ff_accepts_stale_ancestor']=git('push',bare,final+':refs/heads/main',cwd=local,ok=False).returncode==0
 results['exact_cas_rejects_stale_base']=git('--git-dir='+str(bare),'update-ref','refs/heads/main',final,b,ok=False).returncode!=0
 assert all(results.values()),results
 payload={'scope':'Reference fixture only; not R11-B implementation, real signature, GitHub enforcement, or production transaction','results':results,'passed':sum(results.values()),'total':len(results),'sqlite':sqlite3.sqlite_version,'git':git('--version').stdout.strip()}
 print(json.dumps(payload,indent=2))
 if len(sys.argv)>1:pathlib.Path(sys.argv[1]).write_text(json.dumps(payload,indent=2))
