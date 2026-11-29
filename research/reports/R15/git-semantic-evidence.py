#!/usr/bin/env python3
"""R15 supplemental read-only evidence. No source builds or target execution."""
import csv, collections, hashlib, json, os, pathlib, re, subprocess, tempfile
from tree_sitter import Language, Parser
import tree_sitter_rust
from importlib.metadata import version
from git_evidence_compat import PINS, git, writecsv
PARSER=Parser(Language(tree_sitter_rust.language()))
OUT=pathlib.Path(os.environ["R15_OUTPUT"])
ZERO="0"*40
TYPES={"function_item","function_signature_item","struct_item","enum_item","trait_item","type_item","const_item","static_item","mod_item","impl_item","macro_definition"}
def digest(x): return hashlib.sha256(x).hexdigest()
def tree(repo,rev):
    result={}
    for row in git(repo,"ls-tree","-r","-z",rev).stdout.split(b"\0"):
        if not row: continue
        meta,path=row.split(b"\t",1);mode,kind,oid=meta.decode().split()
        result[path.decode("utf-8","surrogateescape")]=(mode,oid)
    return result
def raw(repo,a,b):
    x=git(repo,"diff","--raw","--no-abbrev","-z","--no-renames",a,b).stdout.split(b"\0")
    for i in range(0,len(x)-1,2):
        m=x[i].decode().split()
        if len(m)!=5: raise ValueError("raw diff shape")
        yield x[i+1].decode("utf-8","surrogateescape"),m[2],m[3],m[4]
def path_kind(p):
    if p.startswith(("vendor/","third_party/")) or "/vendor/" in p: return "vendor"
    if p.startswith((".github/","packaging/","nix/","scripts/")) or p in {"Cargo.lock","Cargo.toml","flake.lock","flake.nix"}: return "build_dependency"
    if p.startswith(("docs/","assets/")) or p.lower().endswith((".md",".png",".svg",".ico",".jpg",".webp")): return "docs_assets"
    if re.search(r"(^|/)(tests?|fuzz|benches|examples|test-support)(/|$)|(?:^|_)tests?\.rs$",p): return "test_fixture"
    if p.endswith(".rs"): return "rust"
    return "other"
def main():
    OUT.mkdir(parents=True,exist_ok=True)
    ledger=pathlib.Path(__file__).with_name("commit-to-feature.csv")
    with ledger.open(newline="",encoding="utf8") as f: inputs=list(csv.DictReader(f))
    with tempfile.TemporaryDirectory() as td:
        repo=pathlib.Path(td);git(repo,"init","--bare")
        for name,remote,sha in PINS:
            git(repo,"fetch","--no-tags","https://github.com/"+remote+".git",sha)
            assert git(repo,"rev-parse","FETCH_HEAD").stdout.decode().strip()==sha
            git(repo,"update-ref","refs/heads/"+name,sha)
        git(repo,"fsck","--connectivity-only")
        assert git(repo,"rev-parse","--is-shallow-repository").stdout.strip()==b"false"
        heads={n:s for n,r,s in PINS};trees={n:tree(repo,s) for n,s in heads.items()}
        empty=git(repo,"hash-object","-t","tree","-w","--stdin",input=b"").stdout.decode().strip()
        hist={n:set(git(repo,"rev-list",s).stdout.decode().split()) for n,s in heads.items()}
        wanted={n:hist[n]-hist["Serein"] if n!="Serein" else hist[n] for n in heads}
        for name in heads:
            if name!="Serein": assert wanted[name]=={r["commit_sha"] for r in inputs if r["fork"]==name}
        ast_cache={};ast_status={};ast_rows=[];lineage=[];commit_rows=[];rev_edges=[];merge_rows=[];net_rows=[];sig=collections.defaultdict(list);summary=collections.Counter()
        proc=subprocess.Popen(["git","-C",str(repo),"cat-file","--batch"],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
        def blob(oid):
            proc.stdin.write((oid+"\n").encode());proc.stdin.flush()
            header=proc.stdout.readline().split()
            if len(header)!=3 or header[1]!=b"blob": raise ValueError("not blob "+oid)
            data=proc.stdout.read(int(header[2]));assert proc.stdout.read(1)==b"\n";return data
        def ast(oid):
            if oid==ZERO: return {}
            if oid in ast_cache: return ast_cache[oid]
            data=blob(oid);root=PARSER.parse(data).root_node; ast_status[oid]="parse_error" if root.has_error else "parsed"
            result=collections.defaultdict(list)
            def visit(node,scope):
                kind=node.type;name=node.child_by_field_name("name")
                if kind=="impl_item":
                    target=node.child_by_field_name("type");trait=node.child_by_field_name("trait")
                    scope=scope+("impl:"+("".join(data[trait.start_byte:trait.end_byte].decode("utf8","replace").split())+" for " if trait else "")+("".join(data[target.start_byte:target.end_byte].decode("utf8","replace").split()) if target else "?"),)
                elif kind in TYPES and name:
                    label=data[name.start_byte:name.end_byte].decode("utf8","replace")
                    key="::".join(scope+(kind+":"+label,))
                    # Raw declaration body hash includes whitespace/comments. Not semantic equivalence.
                    result[key].append(digest(data[node.start_byte:node.end_byte]))
                    if kind in {"mod_item","trait_item","function_item"}: scope=scope+(kind+":"+label,)
                for child in node.named_children: visit(child,scope)
            visit(root,())
            ast_cache[oid]={k:tuple(sorted(v)) for k,v in result.items()}
            return ast_cache[oid]
        def ast_delta(name,sha,parent,path,b,a,kind):
            if not path.endswith(".rs"): return
            try:
                old,new=ast(b),ast(a)
                for key in sorted(old.keys()|new.keys()):
                    before=old.get(key,());after=new.get(key,())
                    if before!=after:ast_rows.append([name,sha,parent,path,key,"add" if not before else "remove" if not after else "modify",";".join(before),";".join(after),ast_status.get(b,"absent"),ast_status.get(a,"absent")])
                summary["rust_pairs"]+=1
            except (ValueError,UnicodeError,RecursionError) as exc:
                ast_rows.append([name,sha,parent,path,"","unknown","","",type(exc).__name__,str(exc)[:200]])
                summary["rust_pair_errors"]+=1
        for name,sha_set in wanted.items():
            # Full current fork vs upstream diff; no application, no merge or remote writes.
            if name!="Serein":
                for path,b,a,st in raw(repo,heads["Serein"],heads[name]):
                    net_rows.append([name,path,b,a,st,path_kind(path)])
            for sha in sorted(sha_set):
                parents=git(repo,"show","-s","--format=%P",sha).stdout.decode().split()
                kind_count=collections.Counter();relation=collections.Counter()
                for parent in (parents or [empty]):
                    rows=list(raw(repo,parent,sha))
                    if len(parents)<=1 and rows:
                        fwd=tuple(sorted(rows));sig[fwd].append((name,sha))
                    for path,b,a,st in rows:
                        kind=path_kind(path)
                        cur=trees[name].get(path,("",ZERO))[1]
                        up=trees["Serein"].get(path,("",ZERO))[1]
                        own="after_blob_at_head" if cur==a else "before_blob_at_head" if cur==b else "changed_since"
                        upstream="same_after_blob" if up==a else "same_before_blob" if up==b else "different"
                        kind_count[kind]+=1;relation[own]+=1
                        lineage.append([name,sha,parent,path,b,a,st,kind,cur,up,own,upstream])
                        ast_delta(name,sha,parent,path,b,a,kind)
                if len(parents)==2:
                    result=git(repo,"show","--format=","--remerge-diff",sha,check=False)
                    merge_rows.append([name,sha,result.returncode,len(result.stdout),digest(result.stdout)])
                # File category is evidence, not behavioral classification. Test-named paths may contain production code.
                commit_rows.append([name,sha,len(parents),sum(kind_count.values()),json.dumps(kind_count,sort_keys=True),json.dumps(relation,sort_keys=True)])
        for changes,items in sig.items():
            inv=tuple(sorted((p,a,b,{"A":"D","D":"A"}.get(st,st)) for p,b,a,st in changes))
            if inv not in sig:continue
            for n,a in items:
                for m,b in sig[inv]:
                    if n!=m or a==b:continue
                    if git(repo,"merge-base","--is-ancestor",a,b,check=False).returncode==0:
                        rev_edges.append([n,a,b,len(changes),"exact_inverse_path_blob_transition_ancestor_not_full_revert_proof"])
        proc.stdin.close();proc.wait();assert proc.returncode==0
        writecsv(OUT/"commit-scope.csv",["repo","sha","parent_count","path_occurrences","path_kind_counts","head_relation_counts"],commit_rows)
        writecsv(OUT/"head-lineage.csv",["repo","sha","parent","path","before","after","status","path_kind","own_head_blob","upstream_head_blob","own_relation","upstream_relation"],lineage)
        writecsv(OUT/"rust-ast-symbol-delta.csv",["repo","sha","parent","path","qualified_symbol","change","before_decl_hashes","after_decl_hashes","before_parse","after_parse"],ast_rows)
        writecsv(OUT/"inverse-blob-candidates.csv",["repo","earlier","later","paths","evidence"],rev_edges)
        writecsv(OUT/"merge-resolution.csv",["repo","sha","exit","remerge_diff_bytes","sha256"],merge_rows)
        writecsv(OUT/"net-head-paths.csv",["fork","path","upstream_blob","fork_blob","status","path_kind"],net_rows)
        stats={"status":"MECHANICAL_AND_SYNTAX_ONLY","semantic_comparison":"NOT_DONE","commits":len(commit_rows),"parent_path_occurrences":len(lineage),"net_head_path_records":len(net_rows),"rust_pairs":summary["rust_pairs"],"rust_pair_errors":summary["rust_pair_errors"],"rust_blobs":len(ast_status),"rust_parse_errors":sum(s=="parse_error" for s in ast_status.values()),"ast_delta_rows":len(ast_rows),"inverse_edges":len(rev_edges),"merge_nonempty":sum(r[3]>0 for r in merge_rows),"merge_errors":sum(r[2]!=0 for r in merge_rows),"tree_sitter":version("tree-sitter"),"tree_sitter_rust":version("tree-sitter-rust")}
        (OUT/"summary.json").write_text(json.dumps(stats,indent=2))
        print(json.dumps(stats,indent=2),flush=True)
if __name__=="__main__": main()
