import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
const client = new Client({name:'local-smoke-test',version:'1.0.0'});
const name = 'review_listing_fields';
const input = {"items":[{"ref":"demo-A","manufacturerOutsideEU":true,"provided":["manufacturerName","productImage","productIdentifier"],"safetyInfo":"unknown"}]};
async function invoke(args) {
  const result=await client.callTool({name,arguments:args});
  assert.ok(!result.isError);
  assert.deepEqual(JSON.parse(result.content[0].text),result.structuredContent);
  return result.structuredContent;
}
async function invalid(args) {
  const result=await client.callTool({name,arguments:args});
  assert.equal(result.isError,true);
}
try {
  await client.connect(new StdioClientTransport({command:process.execPath,
    args:[fileURLToPath(new URL('./server.mjs',import.meta.url))]}));
  const list=await client.listTools();
  assert.deepEqual(list.tools.map(t=>t.name),[name]);
  assert.ok(list.tools[0].outputSchema.properties.rowsWithGaps);
  const data=await invoke(input);
  assert.ok(data.rows[0].missing.includes('responsibleName'));
  assert.equal(data.rowsWithGaps,1);
  const example = input.items[0];
  const other = await invoke({items:[{...example,manufacturerOutsideEU:false},
    {...example,manufacturerOutsideEU:null,safetyInfo:'needed'}]});
  assert.ok(!other.rows[0].missing.includes('responsibleName'));
  assert.ok(other.rows[1].missing.includes('safetyInformation'));
  assert.ok(other.rows[1].review.length);
  await invalid({items:[{...example,manufacturerOutsideEU:'no'}]});
  console.log(name,'PASS');
} finally {
  await client.close();
}
