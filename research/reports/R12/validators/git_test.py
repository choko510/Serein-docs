import subprocess as s,tempfile,pathlib,json,os
with tempfile.TemporaryDirectory() as d:
 def g(*args,ok=True):
  p=s.run(['git','-C',d,*args],text=True,capture_output=True); assert not ok or p.returncode==0,(args,p.stderr); return p
 def rev(x): return g('rev-parse',x).stdout.strip()
 def write(p,v): pathlib.Path(d,p).write_text(v)
 def commit(p,v,msg): write(p,v);g('add',p);g('commit','-qm',msg);return rev('HEAD')
 g('init','-q','-b','upstream');g('config','user.email','test@example.invalid');g('config','user.name','R12 fixture')
 b=commit('base','0','base');g('checkout','-qb','product');p=commit('feature','enabled','patch');q=commit('dependent','requires feature','dependent');g('checkout','upstream');u=commit('base','1','update');g('checkout','-qb','candidate',u);g('cherry-pick',p,q);c=rev('HEAD');t=rev('HEAD^{tree}')
 results={}
 results['normal_replay']=g('merge-base','--is-ancestor',u,c,ok=False).returncode==0
 results['dependent_replay']=pathlib.Path(d,'dependent').exists() and pathlib.Path(d,'feature').exists()
 g('checkout','-qb','withdraw',u);g('cherry-pick',q);results['withdraw_semantic_failure']=not pathlib.Path(d,'feature').exists() and pathlib.Path(d,'dependent').exists()
 g('checkout','product');g('merge','--no-ff','--no-commit','candidate');g('read-tree','--reset','-u',t);g('commit','-qm','integration');m=rev('HEAD');results['same_tree_different_commit']=rev('HEAD^{tree}')==t and m!=c
 results['final_ancestry']=all(g('merge-base','--is-ancestor',x,m,ok=False).returncode==0 for x in [q,c]);
 n=commit('late','x','late main');results['stale_main_cas_rejected']=g('update-ref','refs/heads/product',m,q,ok=False).returncode!=0
 g('checkout','candidate');c2=commit('latecandidate','y','late candidate');results['stale_candidate_detected']=c2!=c;results['tree_difference_detected']=rev('HEAD^{tree}')!=t
 results['non_ff_upstream_detected']=g('merge-base','--is-ancestor',u,b,ok=False).returncode!=0
 print(json.dumps({'results':results,'pass':sum(results.values()),'total':len(results),'fixture_only':True},indent=2));assert all(results.values())
