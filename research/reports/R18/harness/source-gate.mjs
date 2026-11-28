// Pinned-source research gate, NOT runtime certification or a generic Rust parser.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const pin='f5a8dfec0dfbfd345ad94dac980251783d90ac61';
const root=resolve(process.argv[2]);
const out=resolve(process.argv[3]);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024});
assert.equal(git('rev-parse','HEAD').trim(),pin);
assert.equal(git('status','--porcelain').trim(),'');
const cat='crates/extensions/src/builtin_plugins/catalog.rs';
const pref='crates/local-store/src/lib.rs', ui='crates/ui/src/lib.rs', settings='crates/ui/src/settings.rs', app='apps/desktop/src/app_settings.rs', main='apps/desktop/src/main.rs';
const specs=[
 ['NoTypingAnimation','no_typing_animation',main,'ui::typing::set_animate(!self.messaging.no_typing_animation);'],
 ['ExactTimestamps','exact_timestamps',main,'ui::local_time::set_exact_timestamps(self.messaging.exact_timestamps);'],
 ['Unindent','unindent',main,'ui::set_unindent(self.messaging.unindent);'],
 ['FixCodeblockGap','fix_codeblock_gap',main,'ui::set_fix_codeblock_gap(self.messaging.fix_codeblock_gap);'],
 ['ReplyTimestamp','reply_timestamp',main,'ui::set_reply_timestamps(self.messaging.reply_timestamp);'],
 ['PlainFolderIcon','plain_folder_icon','crates/ui/src/guild_folders.rs','folder_mosaic_for(folder, state, self.plain_folder_icon)'],
 ['NoServerEmojis','no_server_emojis',ui,'self.mention_menu.no_server_emojis = self.no_server_emojis;'],
 ['CopyEmojiMarkdown','copy_emoji_markdown',main,'ui::emoji_details::set_markdown_copy(self.messaging.copy_emoji_markdown);']
];
const paths=[...new Set([cat,pref,ui,settings,app,main,...specs.map(s=>s[2])])];
const normalize=s=>s.replace(/\r\n/g,'\n');
const originals=Object.fromEntries(paths.map(p=>[p,normalize(git('show',pin+':'+p))]));
const load=()=>Object.fromEntries(paths.map(p=>[p,normalize(readFileSync(join(root,p),'utf8'))]));
const sha=s=>createHash('sha256').update(s,'utf8').digest('hex');
function rows(s) {
 const out=new Map();
 for(const m of s.matchAll(/^\s*id: "([^"]+)",\n[\s\S]*?^\s*port: Port::(\w+),\n[\s\S]*?^\s*setting: ([^\n]+),\n/gm)){
   if(out.has(m[1]))throw Error('duplicate id '+m[1]);
   out.set(m[1],m[2]+'|'+m[3]);
 }
 return out;
}
const baseline=rows(originals[cat]);
assert.equal(baseline.size,166,'pinned inventory parsing incomplete');
function verify(files){
 const failures=[];
 const actual=rows(files[cat]);
 for(const [id,claim] of baseline)if(actual.get(id)!==claim)failures.push('claim:'+id);
 for(const id of actual.keys())if(!baseline.has(id))failures.push('unexpected-id:'+id);
 // Exact pinned-line anchors are intentionally conservative; an upstream ref change requires review.
 const has=(p,s)=>files[p].split('\n').some(l=>!l.trim().startsWith('//')&&l.trim().includes(s));
 for(const [variant,f,consumer,anchor] of specs){
   const id=[...baseline].find(([_,v])=>v.endsWith('Some(Setting::'+variant+')'))?.[0];
   if(!id)throw Error('missing pinned variant '+variant);
   if(!has(pref,'pub '+f+': bool,'))failures.push('pref:'+f);
   if(!has(ui,'pub '+f+': bool,'))failures.push('ui:'+f);
   if(!has(pref,f+': false,'))failures.push('default:'+f);
   if(!has(app,f+': ui.'+f+','))failures.push('save:'+f);
   if(!has(app,'ui.'+f+' = value.'+f+';'))failures.push('restore:'+f);
   const arm=new RegExp('Some\\(Setting::'+variant+'\\)\\s*=>\\s*(?:\\{\\s*)?\\(&mut self\\.'+f+', plugin\\.note\\)');
   if(!arm.test(files[settings]))failures.push('switch:'+f);
   const occurrences=s=>s.split('\n').filter(l=>!l.trim().startsWith('//')&&l.includes(anchor)).length;
   if(occurrences(files[consumer])!==occurrences(originals[consumer])||!has(consumer,anchor))failures.push('consumer:'+f);
 }
 return failures;
}
const results=[];
const positive=verify(load());assert.deepEqual(positive,[]);results.push({name:'pinned baseline',result:'PASS'});
function mutation(name,p,from,to,want){
 const files=load();const before=files[p];assert.ok(before.includes(from),name+' anchor not found');
 files[p]=before.replace(from,to);assert.notEqual(files[p],before);
 const errors=verify(files);assert.ok(errors.includes(want),name+': '+JSON.stringify(errors));
 results.push({name,result:'REJECTED_AS_EXPECTED',errors});
}
mutation('missing preference',pref,'pub copy_emoji_markdown: bool,','', 'pref:copy_emoji_markdown');
mutation('missing UI field',ui,'pub copy_emoji_markdown: bool,','', 'ui:copy_emoji_markdown');
const target=originals[cat].match(/id: "translate",[\s\S]*?port: Port::Planned/)[0];
mutation('unearned Native',cat,target,target.replace('Port::Planned','Port::Native'),'claim:translate');
mutation('disconnected consumer',main,specs[7][3],'/* removed */','consumer:copy_emoji_markdown');
for(const [variant,f,consumer,anchor] of specs){
 mutation('save '+f,app,f+': ui.'+f+',',f+': false,','save:'+f);
 mutation('restore '+f,app,'ui.'+f+' = value.'+f+';','/* removed */','restore:'+f);
 mutation('consumer '+f,consumer,anchor,'/* removed */','consumer:'+f);
}
// Canonical research inventory (not the original Rust generator): explicit pin, UTF-8/LF, bytewise order.
function canonical(entries){return JSON.stringify({schema:1,source:pin,claims:[...entries].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([id,claim])=>({id,claim}))},null,2)+'\n'}
const canonicalBytes=canonical(baseline);
assert.equal(canonicalBytes,canonical([...baseline].reverse()));
writeFileSync(join(out,'canonical-claims.json'),canonicalBytes);
writeFileSync(join(out,'source-gate.json'),JSON.stringify({pin,scope:'static pinned anchors; no runtime certification',sourceHashes:Object.fromEntries(paths.map(p=>[p,sha(originals[p])])),canonicalSha256:sha(canonicalBytes),results},null,2)+'\n');
console.log(JSON.stringify({pin,passed:results.length,canonicalSha256:sha(canonicalBytes),results},null,2));
assert.equal(git('status','--porcelain').trim(),'');
