import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import * as core from '../core.mjs';

const bytes = text => new TextEncoder().encode(text);
const check = (input, options) => core.checkFile(typeof input === 'string' ? bytes(input) : input, 'test.csv', options);
const fails = (input, code, name = 'test.csv') => assert.rejects(core.checkFile(input, name), error => error.code === code);
const RP = core.RESPONSIBLE;

// Anonymous template from earlier versions, in every separator, gives the same answer.
const template = readFileSync('plugins/gpsr/skills/check-gpsr-sheet/example.csv', 'utf8');
for (const input of [template, '\ufeff' + template.replaceAll('\n', '\r\n'), template.replaceAll(',', ';'), template.replaceAll(',', '\t')]) {
  const r = await check(input);
  assert.deepEqual(r.rows.map(x => [x.ref, x.missing, x.ifOutsideEU]), [['mug-01', RP, []], ['bag-02', [], RP]]);
  assert.deepEqual(r.notInFile, []);
}

// Shopify: later rows inherit shared details, image-only rows are skipped, quotes and line breaks survive.
const shopify = [
  'Handle,Title,Vendor,Type,Variant SKU,Variant Price,Image Src,GPSR Manufacturer (product.metafields.custom.gpsr_manufacturer),EU Responsible Person Email',
  'bag,"Cotton, ""big"" bag",X,Bag,BAG-R,9,http://i/1.jpg,"Acme\nhi@acme.example",',
  'bag,,,,BAG-B,9,,,', 'bag,,,,,,http://i/3.jpg,,', 'cup,Cup,X,,CUP-1,9,,,'
].join('\n');
let r = await check(shopify);
assert.deepEqual([r.rowsChecked, r.rowsSkipped], [3, 1]);
assert.deepEqual(r.rows.map(x => x.missing), [[], [], ['manufacturerName', 'productImage', 'productType']]);
assert.deepEqual(r.byField.responsibleElectronic, { missing: 0, ifOutsideEU: 3, examples: ['BAG-R', 'BAG-B', 'CUP-1'] });
assert.ok(r.notInFile.includes('manufacturerPostal'), 'an absent column is reported separately from a blank cell');
assert.ok(!r.byField.manufacturerPostal);
assert.equal((await check(shopify, { manufacturer: 'outside-eu' })).byField.responsibleElectronic.missing, 3);
r = await check(shopify, { manufacturer: 'eu' });
assert.ok(!r.responsibleGap && !r.byField.responsibleElectronic && !r.notInFile.includes('responsibleName'));

// Marketplace template: settings row, readable names, machine names, then products.
const amazon = [
  'TemplateType=x\tVersion=1', 'Seller SKU\tProduct Type\tMain Image URL\tGPSR Safety Attestation\tParentage\t',
  'contribution_sku#1.value\tproduct_type#1.value\tmain_product_image_locator[marketplace_id=A]#1.media_location\tgpsr_safety_attestation[marketplace_id=A]#1.value\tparentage_level\tdsa_responsible_party_address[marketplace_id=A]#1.value',
  'P1\tLAMP\t\t\tParent\t', 'S1\tLAMP\thttp://x/1\tYes\tChild\t', 'S2\tLAMP\thttp://x/1\tYes\tChild\teu@rp.example'
].join('\n');
r = await check(amazon);
assert.deepEqual([r.headerRow, r.rowsChecked, r.rowsSkipped, r.attestationColumn], [2, 2, 1, 'GPSR Safety Attestation']);
assert.deepEqual(r.rows.map(x => [x.row, x.ifOutsideEU, x.safety]), [[5, ['responsibleElectronic'], 'decide'], [6, [], 'decide']]);

// Chinese and Western European encodings, country column, placeholder values.
const gbk = Uint8Array.from([0xbb, 0xf5, 0xba, 0xc5, 0x2c, 0xd6, 0xd0, 0xb9, 0xfa, 0x2c, 0xc9, 0xcc, 0xc6, 0xb7, 0xcd, 0xbc, 0xc6, 0xac, 0x0a, 0x41, 0x2c, 0x62, 0x2c, 0x63]);
assert.deepEqual((await check(gbk)).columnsUsed, { productImage: ['商品图片'], productIdentifier: ['货号'] });
r = await check('sku,Hersteller Name,Hersteller Land,Verantwortliche Person Name\nA,M\u00fcller,China,n/a\nB,x,Frankreich,\nC,x,Norwegen,-\nD,x,GB,none\nE,x,FR,x\n');
assert.deepEqual(r.manufacturerLocation, { outside: 2, inside: 2, unknown: 1 });
assert.deepEqual(r.rows.map(x => [x.missing.length, x.ifOutsideEU.length]), [[1, 0], [0, 0], [0, 1], [1, 0], [0, 0]]);
assert.equal((await check(Uint8Array.from([...bytes('sku,image,Hersteller,'), 0xc4, ...bytes('\nA,b,c,d')]))).rowsChecked, 1);
assert.deepEqual(['中国', '法国', 'EL', 'uk', 'Northern Ireland', 'Iceland', 'nowhere'].map(core.outsideEU), [true, false, false, true, null, null, null]);

// Ambiguous columns are never guessed.
const kinds = header => core.classifyHeader(header);
for (const h of ['VARIATION 1 TYPE', 'external_product_id_type', 'Country of Origin', 'UK Responsible Person', '采购负责人', 'manufacturer_minimum_age', 'Vendor', 'Brand']) assert.equal(kinds(h), null, h);
assert.equal(kinds('负责人').special, 'unclear');
r = await check('sku,image,Manufacturer details,负责人\nA,x,Acme,小王\nB,x,,\n');
assert.deepEqual([r.combinedColumns, r.unclearColumns, r.rows[1].missing], [['Manufacturer details'], ['负责人'], core.MANUFACTURER]);

// Excel, with shared and inline text, a gap in the cells and a hidden sheet.
const zip = files => {
  const parts = [], directory = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const data = deflateRawSync(Buffer.from(text)), local = Buffer.alloc(30), central = Buffer.alloc(46);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(8, 8); local.writeUInt16LE(name.length, 26);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(8, 10); central.writeUInt32LE(data.length, 20);
    central.writeUInt16LE(name.length, 28); central.writeUInt32LE(offset, 42);
    parts.push(local, Buffer.from(name), data); directory.push(central, Buffer.from(name));
    offset += 30 + name.length + data.length;
  }
  const tail = Buffer.concat(directory), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(Object.keys(files).length, 10); end.writeUInt32LE(tail.length, 12); end.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...parts, tail, end]));
};
const workbook = {
  'xl/workbook.xml': '<workbook><sheets><sheet name="Notes" r:id="r1"/><sheet name="Items" r:id="r2"/><sheet name="Old" state="hidden" r:id="r2"/></sheets></workbook>',
  'xl/_rels/workbook.xml.rels': '<Relationships><Relationship Id="r1" Target="worksheets/sheet1.xml"/><Relationship Target="/xl/worksheets/sheet2.xml" Id="r2"/></Relationships>',
  'xl/sharedStrings.xml': '<sst><si><t>SKU</t></si><si><r><t>Manu</t></r><r><t>facturer</t></r></si><si><t>A &amp; B</t></si></sst>',
  'xl/worksheets/sheet1.xml': '<worksheet><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>Hello</t></is></c></row></sheetData></worksheet>',
  'xl/worksheets/sheet2.xml': '<worksheet><sheetData><row r="2"><c r="A2" t="s"><v>0</v></c><c r="C2" t="s"><v>1</v></c><c r="D2" t="inlineStr"><is><t>Image</t></is></c></row><row r="3"/><row r="4"><c r="A4"><v>4.00638133393E+12</v></c><c r="B4" s="1"/><c r="C4" t="s"><v>2</v></c></row></sheetData></worksheet>'
};
r = await core.checkFile(zip(workbook), 'items.xlsx');
assert.deepEqual([r.sheet, r.headerRow, r.rows[0].row, r.rows[0].ref, r.rows[0].missing], ['Items', 2, 4, '4006381333930', ['productImage']]);
await fails(zip({ 'xl/other.xml': '' }), 'bad-excel');
await fails(Uint8Array.from([0x50, 0x4b, 3, 4, 0]), 'bad-excel');
await fails(Uint8Array.from([0xd0, 0xcf, 0x11, 0xe0]), 'old-excel', 'a.xls');
await fails(bytes('hello,world\n1,2'), 'no-columns');
await fails(bytes(''), 'no-columns');
await fails(bytes('sku,image\n\n'), 'no-rows');

// Larger than any marketplace batch limit, and quick.
const started = Date.now();
r = await check('sku,image,EU responsible person name\n' + Array.from({ length: 50000 }, (_, i) => `S${i},x,`).join('\n'));
assert.equal(r.byField.responsibleName.ifOutsideEU, 50000);
assert.ok(Date.now() - started < 15000);
await assert.rejects(check('sku,image\n' + 'a,b\n'.repeat(50020)), e => e.code === 'too-many-rows');

// Command line: no contact details in any output, no overwriting, safe spreadsheet cells.
const folder = mkdtempSync(join(tmpdir(), 'gpsr-'));
const file = join(folder, 'my items.csv'), out = join(folder, 'report.csv');
writeFileSync(file, 'sku,image,Manufacturer name,Manufacturer address,EU responsible person email\n=1+1,x,Secret Maker,Secret Road 1,\n"B\u001b[31m",x,Secret Maker,,secret@rp.example\n');
const cli = (...args) => spawnSync(process.execPath, ['server.mjs', ...args], { encoding: 'utf8', timeout: 20000 });
const text = cli('check', file, '--out', out);
assert.equal(text.status, 0, text.stderr);
const saved = readFileSync(out, 'utf8');
assert.match(saved, /\r\n2,'=1\+1,/);
const json = cli('check', file, '--json', '--manufacturer', 'outside-eu');
assert.equal(JSON.parse(json.stdout).byField.responsibleElectronic.missing, 1);
assert.ok(!json.stdout.includes('xiaochu'), 'output meant for AI assistants stays neutral');
for (const output of [text.stdout, saved, json.stdout, cli('check', file, '--lang', 'zh').stdout]) assert.ok(!/secret|\u001b/i.test(output));
assert.equal(cli('check', file, '--out', out).status, 1);
assert.equal(readFileSync(out, 'utf8'), saved);
for (const args of [['check'], ['check', join(folder, 'missing.csv')], ['check', file, '--manufacturer', 'mars'], ['chek', file]]) {
  const result = cli(...args);
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.ok(result.stderr && !result.stderr.includes('    at '), result.stderr);
}
for (const lang of ['en', 'zh']) {
  r = await check(cli('template', '--lang', lang).stdout);
  assert.deepEqual([r.notInFile, r.rows[0].missing, r.unclearColumns], [[], RP, []]);
}
assert.ok(existsSync(out));
console.log('Spreadsheet checks passed');
