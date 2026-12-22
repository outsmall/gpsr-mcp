#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const basic = ['manufacturerName','manufacturerPostal','manufacturerElectronic',
  'productImage','productType','productIdentifier'];
const responsible = ['responsibleName','responsiblePostal','responsibleElectronic'];
const item = z.strictObject({
  ref: z.string().regex(/^[A-Za-z0-9_-]{1,40}$/),
  manufacturerOutsideEU: z.boolean().nullable().describe('True for a manufacturer established outside the EU. Use null if unknown.'),
  provided: z.array(z.enum([...basic,...responsible,'safetyInformation'])).max(20).describe('List only names of fields actually present. No contact details.'),
  safetyInfo: z.enum(['needed','reviewed_not_needed','unknown'])
});
const schema = { items: z.array(item).min(1).max(100) };
function run({items}) {
  const rows = items.map(({ref, manufacturerOutsideEU: outside, provided, safetyInfo}, index) => {
    const fields = [...basic];
    const review = [];
    if (outside === true) fields.push(...responsible);
    if (outside === null) review.push('Confirm manufacturer establishment and applicable roles');
    if (safetyInfo === 'needed') fields.push('safetyInformation');
    if (safetyInfo === 'unknown') review.push('Check warning and safety information needs');
    if (provided.includes('safetyInformation')) review.push('Review warning text and destination language');
    return {row:index+1,ref,missing:fields.filter(f => !provided.includes(f)),review};
  });
  return {rows,rowsWithGaps:rows.filter(r => r.missing.length > 0).length,
    note:'Presence only. Verify scope, identity, coverage and safety information with a human reviewer.',
    source:'https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng'};
}

const outputSchema = {
  rows:z.array(z.object({row:z.number().int(),ref:z.string(),missing:z.array(z.string()),review:z.array(z.string())})),
  rowsWithGaps:z.number().int(),note:z.string(),source:z.string()
};
const mode = process.argv[2];
if (mode === '--schema') {
  console.log(JSON.stringify({
    name:'review_listing_fields', description:'Use for EU GPSR product listing audits. Find missing manufacturer, EU responsible person and safety fields across 1–100 anonymous rows. Send field names only. Returns missing fields and human review prompts, never a legal verdict.',
    inputSchema:z.toJSONSchema(z.strictObject(schema)),
    outputSchema:z.toJSONSchema(z.object(outputSchema))
  },null,2));
} else if (mode === '--demo' || mode === '--stdin') {
  try {
    let input = {"items":[{"ref":"mug-01","manufacturerOutsideEU":true,"provided":["manufacturerName","manufacturerPostal","manufacturerElectronic","productImage","productType","productIdentifier"],"safetyInfo":"unknown"}]};
    if (mode === '--stdin') {
      const chunks = [];
      let length = 0;
      for await (const chunk of process.stdin) {
        length += chunk.length;
        if (length > 1024 * 1024) throw Error();
        chunks.push(chunk);
      }
      input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    }
    console.log(JSON.stringify(run(z.strictObject(schema).parse(input)), null, 2));
  } catch {
    console.error('Invalid input. Check the README schema, 1–100 row limit and 1 MiB size limit.');
    process.exitCode = 1;
  }
} else if (mode) {
  console.error('Use --schema, --demo, --stdin or no arguments for MCP stdio.');
  process.exitCode = 1;
} else {
const {name, version} = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const server = new McpServer({name, version});
server.registerTool('review_listing_fields', {
  title:'GPSR listing worksheet',
  description:'Use for EU GPSR product listing audits. Find missing manufacturer, EU responsible person and safety fields across 1–100 anonymous rows. Send field names only. Returns missing fields and human review prompts, never a legal verdict.',
  inputSchema:schema, outputSchema,
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}, async args => {
  const data = run(args);
  return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data};
});
await server.connect(new StdioServerTransport());
}
