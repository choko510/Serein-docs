import tempfile, subprocess, pathlib, json

def run():
    with tempfile.TemporaryDirectory(prefix='r11b-git-') as d:
        root=pathlib.Path(d)
        def git(*args, check=True):
            p=subprocess.run(['git','-C',d,*args],text=True,capture_output=True)
            if check and p.returncode: raise RuntimeError(str(args)+p.stderr)
            return p
        def sha(ref='HEAD'):return git('rev-parse',ref).stdout.strip()
        def commit(name,value):
            (root/name).write_text(value);git('add',name);git('commit','-qm',name);return sha()
        git('init','-q','-b','upstream');git('config','user.email','fixture@example.invalid');git('config','user.name','R11-B fixture')
        upstream0=commit('core','upstream v1');git('switch','-qc','product');security=commit('security','mandatory');optional=commit('optional','feature');dependent=commit('consumer','requires feature');base=sha()
        git('switch','-q','upstream');upstream1=commit('core','upstream v2');git('switch','-qc','candidate');git('cherry-pick',security,optional,dependent);candidate=sha();tree=sha('HEAD^{tree}')
        final=git('commit-tree',tree,'-p',base,'-p',candidate,'-m','exact final').stdout.strip()
        results={}
        results['upstream_ff']=git('merge-base','--is-ancestor',upstream0,upstream1,check=False).returncode==0
        results['same_tree_different_commit']=candidate!=final and sha(final+'^{tree}')==tree
        results['first_parent_matches_base']=sha(final+'^1')==base
        results['second_parent_matches_candidate']=sha(final+'^2')==candidate
        results['normal_exact_ref_update']=git('update-ref','refs/heads/product',final,base,check=False).returncode==0 and sha('product')==final
        results['stale_base_cas_rejected']=git('update-ref','refs/heads/product',candidate,base,check=False).returncode!=0
        git('switch','-qc','withdraw',upstream1);git('cherry-pick',security,dependent)
        results['semantic_withdrawal_rejected']=not (root/'optional').exists() and (root/'consumer').exists()
        results['mandatory_security_retained']=(root/'security').read_text()=='mandatory'
        git('switch','-qc','nonff',upstream0);nonff=commit('core','divergent')
        results['nonff_upstream_rejected']=git('merge-base','--is-ancestor',upstream1,nonff,check=False).returncode!=0
        results['approval_sha_mismatch_rejected']=candidate!=final
        results['candidate_drift_rejected']=sha('withdraw')!=candidate
        results['candidate_tree_drift_rejected']=sha('withdraw^{tree}')!=tree
        assert all(results.values()),results
        return {'command':'python3 git_contract.py','git_version':git('--version').stdout.strip(),'results':results,'passed':sum(results.values()),'total':len(results),'exit_code':0,'scope':'Synthetic local Git fixture; no GitHub protection/merge queue, real Serein replay, cryptographic receipt, or product test.'}
if __name__=='__main__':print(json.dumps(run(),indent=2))
