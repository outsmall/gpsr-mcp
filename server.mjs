#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const basic = ['manufacturerName','manufacturerPostal','manufacturerElectronic',
  'productImage','productType','productIdentifier'];
const responsible = ['responsibleName','responsiblePostal','responsibleElectronic'];
const item = z.strictObject({
  ref: z.string().regex(/^[A-Za-z0-9_-]{1,40}$/),
  manufacturerOutsideEU: z.boolean().nullable(),
  provided: z.array(z.enum([...basic,...responsible,'safetyInformation'])).max(20),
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

const server = new McpServer({name:'gpsr-mcp',version:'0.1.0'});
server.registerTool('review_listing_fields', {
  title:'GPSR listing worksheet',
  description:'Local MCP tool for spotting missing product listing data before human EU GPSR review. No legal determinations or online verification.',
  inputSchema:schema,
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}, async args => {
  const data = run(args);
  return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data};
});
await server.connect(new StdioServerTransport());
