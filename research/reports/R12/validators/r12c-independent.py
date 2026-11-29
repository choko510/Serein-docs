import csv, json, sys, itertools, collections, subprocess, pathlib, re, hashlib
from graphlib import TopologicalSorter
root=pathlib.Path(sys.argv[1]); repo=pathlib.Path(sys.argv[2]); output=pathlib.Path(sys.argv[3]); p=json.loads((root/'canonical-plan.json').read_text()); s=json.loads((root/'bootstrap-state-machine.json').read_text())
def read(name):return list(csv.DictReader((root/name).open(newline='',encoding='utf8')))
def index(items):
 d={x['id']:x for x in items};assert len(d)==len(items);return d
F,P,M,G,R,PH,B=map(index,[p[k] for k in ('features','prs','milestones','gates','resources','phases','blockers')])
def refs(vals,keys):
 assert len(vals)==len(set(vals)); assert set(vals)<=set(keys),(vals,keys)
for f in F.values():
 refs(f['depends_on'],F);refs(f['providers'],P);refs(f['requirements'],G);refs(f['adrs'],p['adrs'])
 for provider in f['providers']:assert f['id'] in P[provider]['features']
for q in P.values():
 refs(q['features'],F);refs(q['gates'],G);refs(q['resources'],R)
 for f in q['features']:assert q['id'] in F[f]['providers']
 for key in ('prepare_after','integrate_after'):
  refs(q[key],P|M);assert all((P|M)[x]['phase']<=q['phase'] for x in q[key])
for m in M.values():
 refs(m['requires'],P|M);refs(m['gates'],G)
for b in B.values():refs(b['features'],F)
for ph in PH.values():
 refs(ph['depends_on'],PH);refs(ph['prs'],P);refs(ph['milestones'],M)
orders={ 'feature':list(TopologicalSorter({k:set(v['depends_on']) for k,v in F.items()}).static_order()), 'integration':list(TopologicalSorter({**{k:set(v['integrate_after']+v['prepare_after']) for k,v in P.items()},**{k:set(v['requires']) for k,v in M.items()}}).static_order()),'phase':list(TopologicalSorter({k:set(v['depends_on']) for k,v in PH.items()}).static_order()) }
required={k for k,v in P.items() if v['mode']=='REQUIRED'}
optional=sorted(set(P)-required); records=[]
for mask in range(1<<len(optional)):
 selected=required|{k for i,k in enumerate(optional) if mask>>i&1}; feats=set(); ms={'M-11'}; gates=set()
 while True:
  old=(len(selected),len(feats),len(ms),len(gates))
  for k in list(selected):
   q=P[k];feats.update(q['features']);gates.update(q['gates'])
   for d in q['integrate_after']+q['prepare_after']:(selected if d in P else ms).add(d)
  for k in list(feats):
   f=F[k];feats.update(f['depends_on']);selected.update(f['providers']);gates.update(f['requirements'])
  for k in list(ms):
   m=M[k];gates.update(m['gates'])
   for d in m['requires']:(selected if d in P else ms).add(d)
  if old==(len(selected),len(feats),len(ms),len(gates)):break
 assert all(F[k]['mode'] in ('REQUIRED','OPTIONAL','CONDITIONAL') for k in feats)
 assert all(G[k]['scope']!='DEFERRED' for k in gates)
 assert not any(c['type']=='mutually_exclusive' and {c['from'],c['to']}<=feats for c in p['couplings'])
 records.append((tuple(sorted(selected)),tuple(sorted(gates)),tuple(sorted(feats))))
assert len(set(records))==len(records)
matrix=read('feature-adoption-matrix.csv');assert {x['feature_id'] for x in matrix}==set(F)
for x in matrix:assert set(filter(None,x['depends_on'].split(';')))==set(F[x['feature_id']]['depends_on'])
prs=read('pr-plan.csv');assert {x['pr_id'] for x in prs}==set(P)
for x in prs:assert set(filter(None,(x['depends_on_prs']+';'+x['depends_on_milestones']).split(';')))==set(P[x['pr_id']]['integrate_after'])
coverage=read('source-coverage.csv');summary=json.loads((root/'source-coverage-summary.json').read_text()); verified=[]
def git(*args):return subprocess.check_output(['git','-C',str(repo),*args])
for i in summary['inventories']:
 ref=i['head']; fp='research/reports/'+i['research_id']+'/'+i['file']; raw=git('show',ref+':'+fp);blob=hashlib.sha1(('blob '+str(len(raw))+'\0').encode()+raw).hexdigest()
 if fp.endswith('.md'): rows=[{'id':m.group(1)} for l in raw.decode().splitlines() if (m:=re.match(r'^\|\s*(B\d{2})\s*\|',l))]
 else:rows=list(csv.DictReader(raw.decode().splitlines(keepends=True)))
 def key(x,j):
  n=i['file']
  if n in ('commits.csv','unmerged-candidates.csv'):return x['sha']
  if n in ('mod-catalog.csv','deduplicated-mods.csv'):return x['source']+':'+x['source_id']
  if n=='change-groups.csv':return x['group_id']
  if n=='equivalence-matrix.csv':return ':'.join([x['group_id'],x['left'],x['right'],str(j)])
  if n=='commit-to-feature.csv':return x['fork']+':'+x['commit_sha']
  if n=='localization-coverage.csv':return ':'.join([x['client'],x['type'],x['key'] or 'summary',str(j)])
  return x['id']
 ids=[key(x,j) for j,x in enumerate(rows,1)]; dest=[x for x in coverage if (x['research_id'],x['source_file'])==(i['research_id'],i['file'])];dst=[x['source_id'] for x in dest]
 assert len(ids)==len(set(ids))==len(dst)==len(set(dst));assert set(ids)==set(dst);assert all(x['source_head']==ref and x['source_blob']==blob and ids[int(x['source_row'])-1]==x['source_id'] for x in dest)
 assert blob==i['blob'];verified.append({'research':i['research_id'],'file':i['file'],'head':ref,'blob':blob,'count':len(ids),'missing':0,'extra':0})
assert sum(x['count'] for x in verified)==len(coverage)
results={'counts':{k:len(v) for k,v in [('features',F),('prs',P),('milestones',M),('gates',G),('resources',R),('phases',PH),('blockers',B)]},'orders':orders,'selection_combinations':len(records),'required_prs':sorted(required),'source_verified':verified,'coverage_counts':dict(collections.Counter(x['disposition'] for x in coverage)),'design_witnesses':{'updater_not_M03': 'SEC-UPDATER' not in M['M-03']['gates'],'updater_phase':P['PR-1101']['phase'],'F13.1_phase':P['PR-901']['phase'],'M03_WASM_revocation_gate':False,'M03_EV_HUMAN_scope':G['EV-HUMAN']['criteria'],'M10_gate_table_diff_requires_manual_check':True}}
output.write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
