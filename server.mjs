#!/usr/bin/env node
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { parseArgs } from 'node:util';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import * as core from './core.mjs';

const item = z.strictObject({
  ref: z.string().regex(/^[A-Za-z0-9_-]{1,40}$/),
  manufacturerOutsideEU: z.boolean().nullable().describe('True for a manufacturer established outside the EU. Use null if unknown.'),
  provided: z.array(z.enum([...core.BASIC,...core.RESPONSIBLE,'safetyInformation'])).max(20).describe('List only names of fields actually present. No contact details.'),
  safetyInfo: z.enum(['needed','reviewed_not_needed','unknown'])
});
const schema = { items: z.array(item).min(1).max(100) };
const run = core.reviewItems;

const outputSchema = {
  rows:z.array(z.object({row:z.number().int(),ref:z.string(),missing:z.array(z.string()),review:z.array(z.string())})),
  rowsWithGaps:z.number().int(),nextSteps:z.array(z.string()),note:z.string(),source:z.string()
};

const COPY = {
  en: {
    title: (r, file) => `GPSR listing check · ${file}${r.sheet ? ` · sheet "${r.sheet}"` : ''}`,
    counts: r => `${r.rowsChecked} rows checked, ${r.rowsWithGaps} with blank details${r.rowsWithGapsIfOutsideEU > r.rowsWithGaps ? ` (${r.rowsWithGapsIfOutsideEU} if the manufacturer is outside the EU)` : ''}${r.rowsSkipped ? `, ${r.rowsSkipped} parent or image-only rows skipped` : ''}. Column names on row ${r.headerRow}.`,
    clear: 'No blank product or contact details in the columns found.',
    blank: 'Blank in your file', if: 'Also blank, and needed if the manufacturer is outside the EU', rows: n => (n === 1 ? 'row' : 'rows') + ', e.g.',
    absent: 'Not in this file, so not checked', combined: 'One column holds several details. Check each is there', unclear: 'Column meaning unclear, so not used',
    attestation: h => `"${h}" is a declaration. It does not replace warning text where warnings are needed.`,
    location: n => `Manufacturer location is unknown for ${n} ${n === 1 ? 'row' : 'rows'}. If all are outside the EU, add --manufacturer outside-eu.`,
    next: 'Next steps', saved: f => `Full list saved to ${f}`, save: 'Add --out report.csv to save the list for every row.',
    service: 'No responsible person yet? Xiaochu Compliance, which publishes this tool, offers the service for eligible low-risk products:',
    product: 'Check which EU rules and documents may apply to one product, free and without sign-up:',
    note: 'This checks whether details are present. It does not confirm that they are correct or that a product complies.'
  },
  zh: {
    title: (r, file) => `GPSR 商品资料检查 · ${file}${r.sheet ? ` · 工作表“${r.sheet}”` : ''}`,
    counts: r => `已检查 ${r.rowsChecked} 行，其中 ${r.rowsWithGaps} 行有空缺${r.rowsWithGapsIfOutsideEU > r.rowsWithGaps ? `（制造商在欧盟以外时为 ${r.rowsWithGapsIfOutsideEU} 行）` : ''}${r.rowsSkipped ? `，跳过 ${r.rowsSkipped} 行父商品或纯图片行` : ''}。列名在第 ${r.headerRow} 行。`,
    clear: '在找到的列里，商品和联系信息没有空缺。',
    blank: '文件中为空', if: '同样为空，制造商在欧盟以外时需要补上', rows: () => '行，例如',
    absent: '文件里没有这些列，未检查', combined: '一列里放了多项信息，请逐项核对', unclear: '列名含义不明，未使用',
    attestation: h => `“${h}”是声明，需要警示时不能代替警示文字。`,
    location: n => `${n} 行的制造商所在地未知。如果全部在欧盟以外，请加上 --manufacturer outside-eu。`,
    next: '下一步', saved: f => `完整清单已保存到 ${f}`, save: '加上 --out report.csv 可保存每一行的清单。',
    service: '还没有欧盟责任人？本工具由霄楚合规发布，我们为符合条件的低风险商品提供这项服务：',
    product: '免费查一件商品可能涉及哪些欧盟法规和资料，无需注册：',
    note: '本工具只检查信息是否存在，不确认内容是否正确，也不代表商品合规。'
  }
};
const HELP = `Usage
  gpsr-mcp check <file>   Check a CSV, TSV or Excel (.xlsx, .xlsm) product file on this computer
      --manufacturer outside-eu|eu|unknown   Where the makers are, if the file does not say (default unknown)
      --out <report.csv>   Save the result for every row (never overwrites a file)
      --json               Print the result as JSON, without addresses or contact details
      --lang en|zh         Language of the report
  gpsr-mcp template       Print a CSV template you can fill in
  gpsr-mcp                Start the MCP server for an AI app
Also: --demo, --stdin, --schema`;

function printReport(report, file, lang, out) {
  const t = COPY[lang], label = f => core.LABELS[lang][f], lines = [t.title(report, file), t.counts(report)];
  const list = kind => Object.entries(report.byField).filter(([, v]) => v[kind])
    .map(([f, v]) => `  ${label(f)}: ${v[kind]} ${t.rows(v[kind])} ${v.examples.join(', ')}`);
  const section = (title, items) => items.length && lines.push('', title, ...items);
  section(t.blank, list('missing'));
  section(t.if, list('ifOutsideEU'));
  if (!Object.keys(report.byField).length) lines.push('', t.clear);
  section(t.absent, report.notInFile.map(f => '  ' + label(f)));
  section(t.combined, report.combinedColumns.map(h => '  ' + h));
  section(t.unclear, report.unclearColumns.map(h => '  ' + h));
  if (report.attestationColumn) lines.push('', t.attestation(report.attestationColumn));
  if (report.manufacturerLocation.unknown) lines.push('', t.location(report.manufacturerLocation.unknown));
  section(t.next, core.advice(report.advice, lang).map((step, i) => `  ${i + 1}. ${step}`));
  lines.push('', out ? t.saved(out) : t.save, '');
  if (report.responsibleGap) lines.push(t.service, '  ' + core.siteLink('/plans', lang, 'cli', 'responsible_person'));
  else lines.push(t.product, '  ' + core.siteLink('/agent-check#own-product-precheck', lang, 'cli', 'precheck'));
  console.log([...lines, '', t.note].join('\n'));
}

async function command(args) {
  let lang = 'en';
  try {
    const { values, positionals } = parseArgs({ args, allowPositionals: true, options: {
      manufacturer: { type: 'string', default: 'unknown' }, out: { type: 'string' },
      json: { type: 'boolean', default: false }, lang: { type: 'string', default: 'en' }
    } });
    const [action, file, ...extra] = positionals;
    if (!['en','zh'].includes(values.lang) || !['outside-eu','eu','unknown'].includes(values.manufacturer) || extra.length) throw Error('usage');
    lang = values.lang;
    if (action === 'template' && !file) return process.stdout.write(core.templateCsv(lang));
    if (action !== 'check' || !file) throw Error('usage');
    if (statSync(file).size > core.LIMITS.bytes) throw new core.SheetError('too-large');
    const report = await core.checkFile(readFileSync(file), basename(file), { manufacturer: values.manufacturer });
    if (values.out) writeFileSync(values.out, core.reportCsv(report, lang), { flag: 'wx' });
    if (!values.json) return printReport(report, basename(file), lang, values.out);
    const { advice, ...data } = report;
    console.log(JSON.stringify({ ...data, nextSteps: core.advice(advice, lang), source: core.SOURCE }, null, 2));
  } catch (error) {
    process.exitCode = 1;
    if (error instanceof core.SheetError) return console.error(core.ERRORS[lang][error.code]);
    if (error.code === 'EEXIST') return console.error(lang === 'zh' ? '该报告文件已存在，请换一个文件名。' : 'That report file already exists. Choose another name.');
    if (error.code === 'ENOENT' || error.code === 'EISDIR' || error.code === 'EACCES') return console.error(lang === 'zh' ? '无法打开这个文件，请检查路径。' : 'That file could not be opened. Check the path.');
    if (error.message === 'usage' || String(error.code).startsWith('ERR_PARSE_ARGS')) return console.error(HELP);
    throw error;
  }
}

const mode = process.argv[2];
if (mode === 'check' || mode === 'template') await command(process.argv.slice(2));
else if (mode === '--help' || mode === '-h') console.log(HELP);
else if (mode === '--schema') {
  console.log(JSON.stringify({
    name:'review_listing_fields', description:'Use for EU GPSR product listing audits. Find missing manufacturer, EU responsible person and safety fields across 1–100 anonymous rows. Send field names only. Returns missing fields, human review prompts and next steps, never a legal verdict.',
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
  console.error(HELP);
  process.exitCode = 1;
} else {
const {name, version} = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const server = new McpServer({name, version, title:'GPSR listing check', websiteUrl:'https://xiaochucompliance.com'});
server.registerTool('review_listing_fields', {
  title:'GPSR listing worksheet',
  description:'Use for EU GPSR product listing audits. Find missing manufacturer, EU responsible person and safety fields across 1–100 anonymous rows. Send field names only. Returns missing fields, human review prompts and next steps, never a legal verdict.',
  inputSchema:schema, outputSchema,
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}, async args => {
  const data = run(args);
  return {content:[{type:'text',text:JSON.stringify(data)}],structuredContent:data};
});
await server.connect(new StdioServerTransport());
}
