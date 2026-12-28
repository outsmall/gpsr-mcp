import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
import {readFileSync, mkdtempSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
const published = process.argv.includes('--published');
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url)));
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
  if (published) {
    const registry = 'https://registry.npmjs.org/';
    const response = await fetch(registry + pkg.name + '/latest', {signal:AbortSignal.timeout(20000)});
    assert.equal(response.status, 200, 'npm latest unavailable');
    const meta = await response.json();
    assert.equal(meta.name, pkg.name);
    assert.equal(meta.version, pkg.version, 'npm latest has not propagated');
    assert.equal(meta.dist.tarball, registry + pkg.name + '/-/' + pkg.name + '-' + pkg.version + '.tgz');
    assert.match(meta.dist.integrity, /^sha512-/);
    // npx verifies registry integrity. Do not reuse the checkout or the CI dependency cache.
    const cwd = mkdtempSync(join(tmpdir(), 'mcp-smoke-'));
    await client.connect(new StdioClientTransport({
      command:'npx', args:['-y', pkg.name + '@' + pkg.version], cwd,
      env:{npm_config_registry:registry, npm_config_cache:join(cwd,'cache'),
        npm_config_fetch_retries:'1', npm_config_update_notifier:'false'}
    }), {timeout:120000});
    assert.equal(client.getServerVersion()?.name, pkg.name);
    assert.equal(client.getServerVersion()?.version, pkg.version);
    console.log(meta.dist.tarball, meta.dist.integrity, 'cold npx and MCP handshake passed');
  } else {
    await client.connect(new StdioClientTransport({command:process.execPath,
      args:[fileURLToPath(new URL('./server.mjs',import.meta.url))]}));
    assert.equal(client.getServerVersion()?.name, pkg.name);
    assert.equal(client.getServerVersion()?.version, pkg.version);
  }
  const list=await client.listTools();
  assert.deepEqual(list.tools.map(t=>t.name),[name]);
  assert.ok(list.tools[0].outputSchema.properties.rowsWithGaps);
  const data=await invoke(input);
  assert.ok(data.rows[0].missing.includes('responsibleName'));
  assert.equal(data.rowsWithGaps,1);
  assert.ok(data.nextSteps.length && !/xiaochu/i.test(data.nextSteps.join()), 'tool output stays neutral');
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
