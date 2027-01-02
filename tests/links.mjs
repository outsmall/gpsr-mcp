import {execFileSync} from 'node:child_process';
import {dirname, join, relative} from 'node:path';
import {build} from '../scripts/build-web.mjs';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const config=JSON.parse(readFileSync('examples/mcp.json')).mcpServers['gpsr-mcp'];
const urls=['README.md','docs/README.zh.md'].flatMap(f=>readFileSync(f,'utf8').match(/https:\/\/vscode\.dev\/redirect\/mcp\/install\?[^)]+/g));
assert.equal(urls.length,2);
  // both languages install the same server
for(const url of urls){
  const params=new URL(url).searchParams;
  assert.equal(params.get('name'),'gpsr-mcp');
  assert.deepEqual(JSON.parse(params.get('config')),config);
}
assert.deepEqual(JSON.parse(readFileSync('examples/vscode-mcp.json')).servers['gpsr-mcp'],{type:'stdio',...config});

// Every pinned install command names this version, so a release never leaves an old one behind.
const {version}=JSON.parse(readFileSync('package.json'));
const files=execFileSync('git',['ls-files','-co','--exclude-standard'],{encoding:'utf8'}).trim().split('\n').filter(f=>/\.(md|json|mjs)$/.test(f)&&existsSync(f));
for(const file of files) for(const [,pin] of readFileSync(file,'utf8').matchAll(/gpsr-mcp(?:@|%40)(\d+\.\d+\.\d+)/g)) assert.equal(pin,version,file);

// Local links and headings exist. Links to our site say where the visitor came from.
const slug=h=>h.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').trim().replace(/\s/g,'-');
const text=f=>readFileSync(f,'utf8').replace(/~~~[\s\S]*?~~~|```[\s\S]*?```/g,'');
const repo='https://github.com/outsmall/gpsr-mcp/blob/main/';
const headings=f=>[...text(f).matchAll(/^#+ (.+)$/gm)].map(m=>slug(m[1]));
for(const file of ['README.md','docs/README.zh.md','docs/reference.md','plugins/gpsr/README.md']){
  for(const [,link] of text(file).matchAll(/\]\(([^)\s]+)\)/g)){
    // npm ships only the Chinese README from docs/ and nothing from web/, so the READMEs link to the rest on GitHub. Check those against this checkout.
    const target=link.startsWith(repo)?relative(dirname(file),link.slice(repo.length)):link;
    if(/^https:\/\/xiaochucompliance\.com\/\w/.test(target)) assert.match(target,/\?lang=(en|zh)&utm_source=gpsr-mcp&utm_medium=\w+&utm_campaign=\w+/,file+' '+target);
    if(/^\w+:/.test(target)) continue;
    const [path,anchor]=target.split('#'), full=path?join(dirname(file),path):file;
    assert.ok(existsSync(full),file+' '+target);
    if(anchor) assert.ok(headings(full).includes(decodeURIComponent(anchor)),file+' '+target);
  }
}
for(const old of ['check-a-csv-locally','optional-online-gpsr-precheck','online-tool-reference-for-ai-clients','about-xiaochu-compliance']) assert.ok(headings('README.md').includes(old),old);

assert.equal(readFileSync('web/gpsr-check.html','utf8'),build(),'Run node scripts/build-web.mjs');
// npm shows one root README on the package page and picked the Chinese one for 0.4.0. Keep the English one alone there.
assert.deepEqual(readdirSync('.').filter(f=>/^readme/i.test(f)),['README.md']);
console.log('Links, versions and web page passed');
