import subprocess as sp, sys, pathlib, json, tempfile, importlib.util
src=pathlib.Path(sys.argv[1]).resolve(); out=pathlib.Path(sys.argv[2]).resolve()
spec=importlib.util.spec_from_file_location('r07',src);v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
v.clone();stack=v.make_stack();a=v.replay(stack,v.B,v.A);h=v.replay(a,v.A,v.H)
# Independent emergency probe: choose a changed text path and force conflicting local patch, then retain only mandatory marker.
v.checkout(v.A);v.write('r12c-probe/security-floor.txt','mandatory synthetic marker\n');mandatory=v.commit('R12-C synthetic security floor')
names=v.get('diff','--name-only',v.A,v.H).splitlines()
target=next((x for x in names if x.endswith('.rs') and v.git('cat-file','-e',v.A+':'+x,check=False).returncode==0 and v.git('cat-file','-e',v.H+':'+x,check=False).returncode==0),None)
assert target;v.write(target,'// R12-C deliberately incompatible synthetic patch\n');optional=v.commit('R12-C deliberate conflict')
v.checkout(v.H);v.git('cherry-pick',mandatory);emergency=v.get('rev-parse','HEAD');conflict=v.git('cherry-pick',optional,check=False);assert conflict.returncode!=0;v.git('cherry-pick','--abort');assert v.get('rev-parse','HEAD')==emergency;assert (v.REPO/'r12c-probe/security-floor.txt').exists();assert v.git('merge-base','--is-ancestor',v.H,emergency,check=False).returncode==0
result={'intervals':[[v.B,v.A],[v.A,v.H]],'replay_count':6,'candidate':h[-1],'emergency':emergency,'conflict_path':target,'conflict_exit':conflict.returncode,'upstream_ancestor':True,'scope':'Actual upstream Git history with R07 synthetic patches and separate deliberate conflict; not actual product security fix or runtime test','records':v.results}
out.write_text(json.dumps(result,indent=2));print(json.dumps(result))
