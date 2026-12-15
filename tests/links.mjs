import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const config=JSON.parse(readFileSync('examples/mcp.json')).mcpServers['gpsr-mcp'];
const urls=readFileSync('README.md','utf8').match(/https:\/\/vscode\.dev\/redirect\/mcp\/install\?[^)]+/g);
assert.equal(urls.length,2);
for(const url of urls){
  const params=new URL(url).searchParams;
  assert.equal(params.get('name'),'gpsr-mcp');
  assert.deepEqual(JSON.parse(params.get('config')),config);
}
assert.deepEqual(JSON.parse(readFileSync('examples/vscode-mcp.json')).servers['gpsr-mcp'],{type:'stdio',...config});