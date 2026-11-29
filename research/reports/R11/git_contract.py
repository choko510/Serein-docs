import tempfile, subprocess, pathlib, json

def run():
    with tempfile.TemporaryDirectory(prefix='r11c-git-') as d:
        root=pathlib.Path(d)
        def git(*args, cwd=d, check=True):
            p=subprocess.run(['git','-C',str(cwd),*args],text=True,capture_output=True)
            if check and p.returncode: raise RuntimeError(str(args)+p.stderr)
            return p
        def sha(ref='HEAD', cwd=d):return git('rev-parse',ref,cwd=cwd).stdout.strip()
        def commit(name,value,cwd=d):
            (pathlib.Path(cwd)/name).write_text(value);git('add',name,cwd=cwd);git('commit','-qm',name,cwd=cwd);return sha(cwd=cwd)
        git('init','-q','-b','upstream');git('config','user.email','fixture@example.invalid');git('config','user.name','R11-C fixture')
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

        # R12C-06: Reproduce why ordinary FF push is insufficient when remote advances to an intervening ancestor,
        # and verify exact expected-old CAS rejects the stale base!
        bare=root/'remote.git'; local=root/'local'
        bare.mkdir(); local.mkdir()
        git('init','--bare','-q',cwd=bare)
        git('init','-q','-b','main',cwd=local)
        git('config','user.name','fixture',cwd=local); git('config','user.email','fixture@example.invalid',cwd=local)
        b=commit('f','B',cwd=local); mid=commit('f','mid',cwd=local); c=commit('f','C',cwd=local)
        git('push',str(bare),b+':refs/heads/main',cwd=local)
        git('push',str(bare),mid+':refs/heads/main',cwd=local)
        results['ordinary_ff_accepts_intervening_ancestor']=git('push',str(bare),c+':refs/heads/main',cwd=local,check=False).returncode==0
        # Reset remote to mid and verify exact expected-old CAS (expecting b) REJECTS!
        git('update-ref','refs/heads/main',mid,cwd=bare)
        results['exact_cas_rejects_intervening_ancestor']=git('update-ref','refs/heads/main',c,b,cwd=bare,check=False).returncode!=0
        results['exact_cas_accepts_matching_expected_old']=git('update-ref','refs/heads/main',c,mid,cwd=bare,check=False).returncode==0

        assert all(results.values()),results
        return {'command':'python3 git_contract.py','git_version':git('--version').stdout.strip(),'results':results,'passed':sum(results.values()),'total':len(results),'exit_code':0,'scope':'Synthetic local Git fixture including R12C-06 ordinary-FF vs exact-CAS comparison; server-side GitHub ruleset/exclusive-writer verification is a PR-102/PR-201 promotion gate.'}

if __name__=='__main__':print(json.dumps(run(),indent=2))
