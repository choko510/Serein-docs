// Research-only restricted shape evaluator, not a standards-compliant JSON Schema implementation.
// node schema-shape-tests.mjs (Node.js >=18), from any directory.
import {readFileSync} from 'node:fs';
const valid=function valid(s,v){
 if(typeof s==="boolean")return s;
 if("const"in s&&v!==s.const)return false;
 if(s.enum&&!s.enum.includes(v))return false;
 const type=v===null?"null":Array.isArray(v)?"array":typeof v;
 if(s.type&&!(Array.isArray(s.type)?s.type:[s.type]).some(t=>t===type||(t==="integer"&&Number.isInteger(v))))return false;
 if(type==="number"&&(!Number.isFinite(v)||("minimum"in s&&v<s.minimum)||("maximum"in s&&v>s.maximum)||("exclusiveMinimum"in s&&v<=s.exclusiveMinimum)))return false;
 if(type==="string"&&((s.minLength!==undefined&&v.length<s.minLength)||(s.pattern&&!new RegExp(s.pattern).test(v))||(s.format==="date-time"&&(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(v)||!Number.isFinite(Date.parse(v))))))return false;
 if(type==="object"){if(s.required&&s.required.some(k=>!Object.prototype.hasOwnProperty.call(v,k)))return false;for(const k of Object.keys(v)){if(s.properties?.[k]){if(!valid(s.properties[k],v[k]))return false}else if(s.additionalProperties===false)return false}}
 if(type==="array"){if(s.minItems!==undefined&&v.length<s.minItems)return false;if(s.uniqueItems&&new Set(v.map(x=>JSON.stringify(x))).size!==v.length)return false;if(s.items&&v.some(x=>!valid(s.items,x)))return false;if(s.contains&&!v.some(x=>valid(s.contains,x)))return false;}
 if(s.oneOf&&s.oneOf.filter(x=>valid(x,v)).length!==1)return false;
 if(s.anyOf&&!s.anyOf.some(x=>valid(x,v)))return false;
 if(s.allOf&&!s.allOf.every(x=>valid(x,v)))return false;
 if(s.not&&valid(s.not,v))return false;
 if(s.if){const branch=valid(s.if,v)?s.then:s.else;if(branch&&!valid(branch,v))return false}
 return true;
};
const run=function run(schema,valid){
const H="a".repeat(64), hash=i=>i.toString(16).padStart(64,"0");
const trial={kind:"trial",schema_version:"1.1.0",run_id:"synthetic",session_id:"synthetic",scenario_id:"S03",scenario_version:"1",lane:"test",arm:"baseline",pair_id:"1",trial_index:0,warmup:false,status:"not_run",reason:"synthetic example",started_utc:null,elapsed_seconds:null,build:null,fixture:null,host:null,quality:null,collector:null,metrics:[],assertions:[],artifacts:[]};
const met={id:"win_pws_bytes",phase:"idle",statistic:"steady_median",unit:"B",required:true,baseline_median:100,delta:0,ci_low:-1,ci_high:1,threshold:10,status:"pass",reason:null};
const dec={kind:"decision",schema_version:"1.1.0",decision_id:"synthetic",policy_sha256:H,fixture_sha256:H,host_fingerprint_sha256:H,scenario_id:"S03",lane:"test",trial_sha256:Array.from({length:20},(_,i)=>hash(i+1)),valid_pairs:10,noise_qualified:true,functional_assertions:[{id:"fixture",status:"pass"}],metrics:[met],verdict:"pass",exception:null,reason:"synthetic shape only"};
const mk=(id,base,edit,expected)=>{const v=JSON.parse(JSON.stringify(base));edit(v);return {id,expected,actual:valid(schema,v)}};
const m={id:"private_resident_slope_bytes_per_hour",unit:"B/hour",scope:"target_tree",method:"test",phase:"soak",statistic:"slope",status:"not_run",value:null,sample_count:0,reason:"not run"};
const tests=[mk("not_run_null_provenance",trial,v=>{},true),mk("not_run_fake_measurement",trial,v=>v.metrics=[{...m,status:"measured",value:-5,sample_count:3,reason:null}],false),mk("not_run_fake_assertion",trial,v=>v.assertions=[{id:"test",status:"pass",detail:"synthetic"}],false),mk("not_run_reason_empty",trial,v=>v.reason="",false),mk("completed_no_provenance",trial,v=>{v.status="completed";v.reason=null;v.started_utc="2026-01-01T00:00:00Z";v.elapsed_seconds=1},false),mk("individual_trial_pass_field",trial,v=>v.gate={verdict:"pass"},false),mk("negative_slope_unknown",trial,v=>v.metrics=[m],true),mk("slope_wrong_unit",trial,v=>v.metrics=[{...m,unit:"B"}],false),mk("decision_shape",dec,v=>{},true),mk("no_required_metric",dec,v=>v.metrics[0].required=false,false),mk("missing_required_metric",dec,v=>v.metrics[0].status="unsupported",false),mk("few_pairs",dec,v=>v.valid_pairs=9,false),mk("too_few_trial_hashes",dec,v=>v.trial_sha256=v.trial_sha256.slice(0,19),false),mk("duplicate_trial_hash",dec,v=>v.trial_sha256[1]=v.trial_sha256[0],false),mk("noisy",dec,v=>v.noise_qualified=false,false),mk("failed_quality",dec,v=>v.functional_assertions[0].status="fail",false),mk("wrong_decision_unit",dec,v=>v.metrics[0].unit="ms",false),mk("missing_ci",dec,v=>v.metrics[0].ci_high=null,false),mk("exception_on_pass",dec,v=>v.exception={id:"ex",approval_sha256:H,expires_utc:"2026-12-01T00:00:00Z"},false),mk("waiver_no_regression",dec,v=>{v.verdict="waived_regression";v.exception={id:"ex",approval_sha256:H,expires_utc:"2026-12-01T00:00:00Z"}},false),mk("waiver_actual_regression",dec,v=>{v.verdict="waived_regression";v.metrics[0].status="fail";v.exception={id:"ex",approval_sha256:H,expires_utc:"2026-12-01T00:00:00Z"}},true)];
return tests;
};
const schema=JSON.parse(readFileSync(new URL('./result-schema.json',import.meta.url),'utf8'));
const results=run(schema,valid);
console.log(JSON.stringify(results,null,2));
if(results.some(x=>x.expected!==x.actual))process.exitCode=1;
