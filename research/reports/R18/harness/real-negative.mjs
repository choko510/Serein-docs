// Mutate one real dsrp behavior in disposable checkout; compilation failure is NOT a detected behavioral regression.
import { readFileSync,writeFileSync } from 'node:fs';
import { spawnSync,execFileSync } from 'node:child_process';
import { resolve,join } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
const pin='f5a8dfec0dfbfd345ad94dac980251783d90ac61';
assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),pin);
const path=join(root,'crates/ui/src/emoji_details.rs');
const original=readFileSync(path);
const s=original.toString('utf8'),anchor='if markdown && !custom {';
assert.equal(s.split(anchor).length,2);
const mutated=s.replace(anchor,'if false && markdown && !custom {');
try{
 writeFileSync(path,mutated);
 const r=spawnSync('cargo',['+1.98.1','test','--locked','-p','ui','--lib','a_unicode_emoji_copies_as_markup_only_when_asked','--','--nocapture','--test-threads=1'],{cwd:root,encoding:'utf8',timeout:600000,maxBuffer:16*1024*1024});
 const log=(r.stdout??'')+'\n'+(r.stderr??'');
 writeFileSync(join(out,'real-emoji-noop-negative.log'),log);
 assert.equal(r.error,undefined);
 assert.ok(r.status!==0&&r.status!==null);
 assert.match(log,/a_unicode_emoji_copies_as_markup_only_when_asked.*FAILED/);
 assert.match(log,/test result: FAILED\. 0 passed; 1 failed/);
 assert.match(log,/assertion.*failed/);
 console.log('Real no-op mutation was rejected by actual Rust assertion.');
}finally{writeFileSync(path,original);}
assert.ok(readFileSync(path).equals(original));
