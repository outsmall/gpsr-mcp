import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir='plugins/gpsr/skills/check-gpsr-sheet/';
const csv=readFileSync(dir+'example.csv','utf8').replaceAll('\r','').trim();
const [header,first,second]=csv.split('\n');
const run=(file,input)=>spawnSync(process.execPath,file==='server.mjs'?[file,'--stdin']:[file],{input,encoding:'utf8',timeout:5000});
const convert=input=>run(dir+'convert.mjs',input);
const check=input=>{
  const r=convert(input);
  assert.equal(r.status,0,r.stderr);
  const report=run('server.mjs',r.stdout);
  assert.equal(report.status,0,report.stderr);
  return JSON.parse(report.stdout);
};
const ref=check(csv);
assert.equal(ref.rowsWithGaps,1);
assert.deepEqual(ref.rows[0].missing,['responsibleName','responsiblePostal','responsibleElectronic']);
assert.equal(ref.rows[1].review.length,2);
for(const input of ['\ufeff'+csv.replaceAll('\n','\r\n'),csv.replaceAll(',',';'),csv.replaceAll(',','\t'),csv.replaceAll(',1,',',"1",'),csv.split('\n').map(r=>r.split(',').reverse().join(',')).join('\n')]) assert.deepEqual(check(input),ref);
const batch=n=>[header,...Array.from({length:n},(_,i)=>first.replace('mug-01','item-'+i))].join('\n');
assert.equal(check(batch(100)).rowsWithGaps,100);
for(const input of [header,header+'\n'+first+'\n'+first,csv.replace('yes','maybe'),csv.replace('mug-01','=secret'),csv.replace(',1,',',secret,'),csv.replace(',1,',',,'),csv.replace('ref','product'),csv.replace('safetyInfo,','ref,'),batch(101),'x'.repeat(65537)]){
  const r=convert(input);
  assert.equal(r.status,1);
  assert.equal(r.stdout,'');
  assert.ok(!r.stderr.includes('secret'));
}
const claudeConfig = JSON.parse(readFileSync('plugins/gpsr/.mcp.json', 'utf8'));
assert.deepEqual(claudeConfig.mcpServers, {
  'gpsr-mcp': {
    command: 'npx',
    args: ['-y', 'gpsr-mcp@0.3.6'],
  },
  'xiaochu-combined': {
    type: 'http',
    url: 'https://xiaochucompliance.com/mcp/combined',
  },
});
console.log('Worksheet checks passed');
