#!/usr/bin/env python3
"""Reproduce R15 historical declaration-overlap candidate tables from CI ZIP."""
import collections,csv,io,json,pathlib,sys,zipfile
from hashlib import sha256
src=pathlib.Path(sys.argv[1]); out=pathlib.Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True)
trans=collections.defaultdict(lambda:collections.defaultdict(set)); names=collections.defaultdict(lambda:collections.defaultdict(set))
with zipfile.ZipFile(src) as z, io.TextIOWrapper(z.open('rust-ast-symbol-delta.csv'),encoding='utf8',newline='') as f:
 for r in csv.DictReader(f):
  if r['before_parse'] not in ('parsed','absent') or r['after_parse'] not in ('parsed','absent'):continue
  p,s=r['path'],r['qualified_symbol']
  if not p.startswith(('crates/','apps/desktop/src/','extensions/')) or '/vendor/' in p or '/tests/' in p or '/examples/' in p or 'test' in s.lower() or not s:continue
  if not s.split('::')[-1].startswith(('function_item:','function_signature_item:','struct_item:','enum_item:','type_item:','trait_item:')):continue
  b,a=r['before_decl_hashes'],r['after_decl_hashes'];trans[p,s,b,a][r['repo']].add(r['sha']);names[p,s][r['repo']].add((b,a))
counts=collections.Counter(); conflicts=0
with (out/'cross-repo-exact-symbol-transitions.csv').open('w',encoding='utf8',newline='') as f:
 w=csv.writer(f); w.writerow(['path','qualified_symbol','before_hashes','after_hashes','repos','commits_by_repo','verdict'])
 for (p,s,b,a),v in sorted(trans.items()):
  if len(v)<2:continue
  group='+'.join(sorted(v));counts[group]+=1
  w.writerow([p,s,b,a,group,json.dumps({n:sorted(v[n]) for n in sorted(v)},separators=(',',':')),'historical_exact_declaration_transition_NOT_behavioral_equivalence'])
with (out/'same-symbol-different-transition-sets.csv').open('w',encoding='utf8',newline='') as f:
 w=csv.writer(f);w.writerow(['path','qualified_symbol','repos','transition_counts','verdict'])
 for (p,s),v in sorted(names.items()):
  if len(v)>1 and len({frozenset(x) for x in v.values()})>1:
   conflicts+=1;w.writerow([p,s,'+'.join(sorted(v)),json.dumps({n:len(v[n]) for n in sorted(v)}),'different_historical_sets_NOT_behavioral_conflict'])
summary={'source_zip_sha256':sha256(src.read_bytes()).hexdigest(),'distinct_filtered_historical_transitions':len(trans),'cross_repo_exact_transition_candidates':sum(counts.values()),'by_repo_combination':dict(counts),'same_symbol_different_transition_sets':conflicts,'status':'MECHANICAL_ONLY'}
(out/'overlap-summary.json').write_text(json.dumps(summary,indent=2),encoding='utf8')
print(json.dumps(summary,indent=2))
