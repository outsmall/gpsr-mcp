// Shared by the MCP server, the command line and the browser page. No imports, no network, no file access.
export const SOURCE = 'https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng';
export const MANUFACTURER = ['manufacturerName', 'manufacturerPostal', 'manufacturerElectronic'];
export const PRODUCT = ['productImage', 'productType', 'productIdentifier'];
export const BASIC = [...MANUFACTURER, ...PRODUCT];
export const RESPONSIBLE = ['responsibleName', 'responsiblePostal', 'responsibleElectronic'];
export const LIMITS = { bytes: 20 * 1024 * 1024, inflated: 120 * 1024 * 1024, rows: 50000 };

export const LABELS = {
  en: {
    manufacturerName: 'Manufacturer name', manufacturerPostal: 'Manufacturer postal address',
    manufacturerElectronic: 'Manufacturer email or web address', productImage: 'Product image',
    productType: 'Product type', productIdentifier: 'Product identifier',
    responsibleName: 'EU responsible person name', responsiblePostal: 'EU responsible person postal address',
    responsibleElectronic: 'EU responsible person email or web address', safetyInformation: 'Warnings and safety information'
  },
  zh: {
    manufacturerName: '制造商名称', manufacturerPostal: '制造商邮寄地址', manufacturerElectronic: '制造商邮箱或网址',
    productImage: '商品图片', productType: '商品类型', productIdentifier: '商品识别信息',
    responsibleName: '欧盟责任人名称', responsiblePostal: '欧盟责任人邮寄地址',
    responsibleElectronic: '欧盟责任人邮箱或网址', safetyInformation: '警示和安全信息'
  }
};

const ADVICE = {
  en: {
    location: 'Confirm where the manufacturer is established. If it is outside the EU, the listing also needs an EU responsible person.',
    responsible: 'Ask whether an EU importer, authorised representative or fulfilment service provider already acts as responsible person for these products, and get the covered products in writing. If nobody does, one is needed before the products are offered to EU consumers.',
    mandate: 'Show a responsible person\'s details only after they have agreed in writing to cover the product.',
    manufacturer: 'Ask the supplier for the manufacturer\'s registered name or trade mark, postal address, and email or web address.',
    product: 'Add the missing picture, product type or identifier to the listing.',
    safety: 'Have someone who knows the product decide which warnings apply, then show them in the language of each country of sale.',
    live: 'Some details are not in this file. Open a few live listings and check them there.'
  },
  zh: {
    location: '先确认制造商设在哪里。如果在欧盟以外，商品页还需要欧盟责任人信息。',
    responsible: '先问清是否已有欧盟进口商、授权代表或仓储配送服务商担任这些商品的责任人，并取得书面的覆盖范围。如果没有，需要先落实一位，再向欧盟消费者销售。',
    mandate: '对方书面同意覆盖该商品后，才能展示其责任人信息。',
    manufacturer: '向供应商索取制造商的注册名称或商标、邮寄地址，以及邮箱或网址。',
    product: '在商品页补上缺少的图片、商品类型或识别信息。',
    safety: '请了解产品的人判断需要哪些警示，再按每个销售国的语言展示。',
    live: '有些信息不在这份文件里。请打开几个实际商品页核对。'
  }
};
export const advice = (codes, lang = 'en') => codes.map(code => ADVICE[lang][code]);

const adviceCodes = ({ missing, unknownLocation, safety, notInFile = [] }) => {
  const has = list => list.some(field => missing.has(field));
  const codes = [];
  if (unknownLocation) codes.push('location');
  if (has(RESPONSIBLE)) codes.push('responsible', 'mandate');
  if (has(MANUFACTURER)) codes.push('manufacturer');
  if (has(PRODUCT)) codes.push('product');
  if (safety) codes.push('safety');
  if (notInFile.length) codes.push('live');
  return codes;
};

/** Presence check for anonymous rows. Used by the MCP tool and --stdin. */
export function reviewItems({ items }) {
  const rows = items.map(({ ref, manufacturerOutsideEU: outside, provided, safetyInfo }, index) => {
    const fields = [...BASIC];
    const review = [];
    if (outside === true) fields.push(...RESPONSIBLE);
    if (outside === null) review.push('Confirm manufacturer establishment and applicable roles');
    if (safetyInfo === 'needed') fields.push('safetyInformation');
    if (safetyInfo === 'unknown') review.push('Check warning and safety information needs');
    if (provided.includes('safetyInformation')) review.push('Review warning text and destination language');
    return { row: index + 1, ref, missing: fields.filter(f => !provided.includes(f)), review };
  });
  const codes = adviceCodes({
    missing: new Set(rows.flatMap(r => r.missing)),
    unknownLocation: items.some(i => i.manufacturerOutsideEU === null),
    safety: items.some(i => i.safetyInfo !== 'reviewed_not_needed')
  });
  return {
    rows, rowsWithGaps: rows.filter(r => r.missing.length > 0).length, nextSteps: advice(codes),
    note: 'Presence only. Verify scope, identity, coverage and safety information with a human reviewer.',
    source: SOURCE
  };
}

// ---------- reading files ----------

export class SheetError extends Error {
  constructor(code) { super(code); this.code = code; }
}
export const ERRORS = {
  en: {
    'too-large': 'The file is larger than 20 MB. Split it and check each part.',
    'too-many-rows': 'The file has more than 50,000 rows. Split it and check each part.',
    'old-excel': 'Old .xls files cannot be read. Save the file as .xlsx or CSV and try again.',
    'bad-excel': 'This Excel file cannot be read. It may be damaged or password protected. Save it as CSV and try again.',
    'no-columns': 'No product columns were recognised. Check that the file has a row of column names, or use the template.',
    'no-rows': 'Column names were found, but there are no product rows below them.'
  },
  zh: {
    'too-large': '文件超过 20 MB。请拆分后分别检查。',
    'too-many-rows': '文件超过 5 万行。请拆分后分别检查。',
    'old-excel': '无法读取旧版 .xls 文件。请另存为 .xlsx 或 CSV 后重试。',
    'bad-excel': '无法读取这个 Excel 文件，可能已损坏或设有密码。请另存为 CSV 后重试。',
    'no-columns': '没有识别到商品列。请确认文件里有一行列名，或使用模板。',
    'no-rows': '找到了列名，但下面没有商品行。'
  }
};

function decode(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { /* not UTF-8 */ }
  // Chinese text in GB encodings uses pairs of high bytes. Western European text has single ones.
  let single = 0, paired = 0;
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] < 0x80) continue;
    let end = i;
    while (end < bytes.length && bytes[end] >= 0x80) end++;
    if (end - i > 1) paired += end - i; else single++;
    i = end;
  }
  return new TextDecoder(paired > single ? 'gb18030' : 'windows-1252').decode(bytes);
}

export function parseDelimited(text, separator, maxRows = Infinity) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  const endRow = () => { row.push(cell); rows.push(row); row = []; cell = ''; };
  for (let i = 0; i < text.length && rows.length < maxRows; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && cell === '') quoted = true;
    else if (c === separator) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; endRow(); }
    else cell += c;
  }
  if ((cell !== '' || row.length) && rows.length < maxRows) endRow();
  return rows;
}

async function inflate(bytes, limit) {
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) { await reader.cancel(); throw new SheetError('too-large'); }
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}

function zipEntries(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = bytes.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new SheetError('bad-excel');
  const entries = new Map();
  let at = view.getUint32(end + 16, true);
  for (let n = view.getUint16(end + 10, true); n > 0; n--) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new SheetError('bad-excel');
    const nameLength = view.getUint16(at + 28, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    entries.set(name, { method: view.getUint16(at + 10, true), size: view.getUint32(at + 20, true), offset: view.getUint32(at + 42, true) });
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  let budget = LIMITS.inflated;
  return async name => {
    const entry = entries.get(name);
    if (!entry) return null;
    const start = entry.offset + 30 + view.getUint16(entry.offset + 26, true) + view.getUint16(entry.offset + 28, true);
    const raw = bytes.subarray(start, start + entry.size);
    if (entry.method !== 0 && entry.method !== 8) throw new SheetError('bad-excel');
    const data = entry.method === 0 ? raw : await inflate(raw, budget);
    budget -= data.length;
    return new TextDecoder().decode(data);
  };
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const unescapeXml = s => s.replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|(\w+));/gi, (all, hex, dec, name) => {
  if (name) return ENTITIES[name] ?? all;
  const code = hex ? parseInt(hex, 16) : Number(dec);
  return code <= 0x10ffff ? String.fromCodePoint(code) : '';
});
const attribute = (tag, name) => unescapeXml(tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1] ?? '');
const xmlText = xml => [...xml.replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, '')
  .matchAll(/<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g)].map(m => unescapeXml(m[1])).join('');

async function readWorkbook(bytes) {
  const read = zipEntries(bytes);
  const workbook = await read('xl/workbook.xml');
  const relations = await read('xl/_rels/workbook.xml.rels');
  if (!workbook || !relations) throw new SheetError('bad-excel');
  const targets = new Map([...relations.matchAll(/<(?:\w+:)?Relationship\b([^>]*)>/g)]
    .map(m => [attribute(m[1], 'Id'), attribute(m[1], 'Target').replace(/^\/?(xl\/)?/, 'xl/')]));
  const shared = [...((await read('xl/sharedStrings.xml')) ?? '').matchAll(/<(?:\w+:)?si(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?si>/g)].map(m => xmlText(m[1]));
  const sheets = [];
  for (const [, tag] of workbook.matchAll(/<(?:\w+:)?sheet\b([^>]*)>/g)) {
    if (attribute(tag, 'state').toLowerCase().includes('hidden')) continue;
    const xml = await read(targets.get(attribute(tag, '(?:\\w+:)?id')));
    if (!xml) continue;
    const rows = [];
    for (const [, rowTag, body = ''] of xml.matchAll(/<(?:\w+:)?row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g)) {
      const cells = [];
      for (const [, cellTag, content = ''] of body.matchAll(/<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g)) {
        const letters = attribute(cellTag, 'r').match(/^[A-Z]{1,3}/)?.[0];
        const column = letters ? [...letters].reduce((n, l) => n * 26 + l.charCodeAt(0) - 64, 0) - 1 : cells.length;
        const type = attribute(cellTag, 't');
        const value = unescapeXml(content.match(/<(?:\w+:)?v(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?v>/)?.[1] ?? '');
        cells[column] = type === 's' ? shared[Number(value)] ?? '' : type === 'inlineStr' ? xmlText(content)
          : type === 'e' ? '' : /^-?\d+(\.\d+)?E[+-]?\d+$/i.test(value) ? String(Number(value)) : value;
      }
      const number = Number(attribute(rowTag, 'r')) || rows.length + 1;
      if (number > LIMITS.rows + 10) { if (cells.some(Boolean)) throw new SheetError('too-many-rows'); continue; }
      rows[number - 1] = Array.from(cells, c => c ?? '');
    }
    sheets.push({ name: attribute(tag, 'name'), rows: Array.from(rows, r => r ?? []) });
  }
  return sheets;
}

// ---------- recognising columns ----------

const normalise = header => String(header).normalize('NFKD').replace(/\p{M}/gu, '').replace(/\[[^\]]*\]/g, ' ')
  .replace(/#\d+(?:\.value)?(?![\w])/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase()
  .replace(/['’]s\b/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const ROLE_MANUFACTURER = /\b(?:manufacturers?|mfr|maker|producer|hersteller|fabricante?|fabbricante|produttore)\b|制造商|生产商|制造企业|生产企业|生产厂家|厂家|厂商/g;
const ROLE_RESPONSIBLE = /\b(?:responsible (?:person|party|economic operator)|responsible|authori[sz]ed rep(?:resentative)?|(?:eu|ec) rep(?:resentative)?|verantwortliche person|personne responsable|persona responsabile|persona responsable)\b|欧盟?责任人|欧盟负责人|责任人|欧代|欧盟(?:授权)?代表|授权代表/g;
const FILLER = /\b(?:gpsr|dsa|eu|european|union|ue|reference|the|of|in|for|and|der|meta|metafields?|custom|product|value)\b|欧盟|产品|商品|的/g;
const WORDS = {
  electronic: [/^(?:email|electronic|website|url|web|internet)$/, /^(?:email|electronic|website|url|web|site|internet|address|adresse|contact|or|link|page|id)$/],
  postal: [/^(?:postale?|mailing|street|physical|registered|anschrift|postanschrift)$/, /^(?:postale?|mailing|street|physical|registered|anschrift|postanschrift|address|adresse|line|1|full|business|geographic)$/],
  address: [/^(?:address|adresse|direccion|indirizzo)$/, /^(?:address|adresse|direccion|indirizzo|full|line|1|business)$/],
  name: [/^(?:name|company|nom|nombre|nome|firma|trademark)$/, /^(?:name|company|nom|nombre|nome|firma|trademark|legal|registered|trade|business|or)$/],
  combined: [/^(?:contact|details?|info|information|data|kontakt)$/, /^(?:contact|details?|info|information|data|kontakt)$/],
  country: [/^(?:country|land|pays|pais|paese)$/, /^(?:country|land|pays|pais|paese|code|region|establishment|or)$/]
};
const CHINESE = {
  electronic: /^(?:电子邮箱|电子邮件|邮箱|邮箱地址|电邮|电子地址|电子联系方式|网址|网站|邮箱或网址)$/,
  postal: /^(?:邮寄地址|邮政地址|通讯地址|详细地址|注册地址)$/, address: /^地址$/,
  name: /^(?:名称|名字|姓名|公司|公司名|公司名称|企业名称)$/, combined: /^(?:联系方式|联系信息|信息|资料|详情)$/,
  country: /^(?:国家|所在国|所在国家|国家地区|所在地)$/
};
const IDENTIFIER = /^(?:(?:seller|item|variant|contribution|product|merchant|custom label)? ?(?:sku|barcode|gtin|ean|upc|asin|mpn)(?: (?:code|number))?|custom label(?: sku)?|(?:item |product )?model(?: (?:number|name|no))?|(?:manufacturer |mfr )?part number|external product id|externally assigned product identifier(?: value)?|product (?:id|identifier|code)|item number|style number|gtin upc ean or isbn|(?:商品|产品|平台|卖家)?(?:sku|asin|ean|upc|编码|编号|型号|条码|条形码|识别码|识别信息|货号))$/;
const IMAGE = /^(?:(?:main|primary|product|item|variant|featured|main product|main offer|cover) )?(?:images?|photos?|pictures?)(?: ?1)?(?: (?:urls?|src|links?|location|locator|locator media location))?$|^(?:item photo url|(?:商品|产品|主)?(?:主图|图片|图)(?:链接|地址|url)?)$/;
const TYPE = /^(?:product type|type|(?:product |item |google product |standard product )?(?:category|categories)|item type(?: (?:keyword|name))?|feed product type|(?:商品|产品)?(?:类型|类目|类别|分类|品类|品名))$/;
const SAFETY = /warning|warnhinweis|avertissement|advertencia|avvertenz|caution|safety (?:info|information|instructions?|text|notice|statement)|sicherheits(?:hinweis|information)|警示|警告|安全(?:信息|说明|提示|须知)/;
const NOT_SAFETY = /attest|cpsia|certif|data sheet|sds|language|图|image/;
const SAFETY_STATES = ['needed', 'reviewed_not_needed', 'unknown'];

/** Returns {field}, {role, part}, {special} or null for one column name. */
export function classifyHeader(header) {
  const text = normalise(header);
  if (!text || text.length > 160) return null;
  if (/^(?:url )?handle$/.test(text)) return { special: 'handle' };
  if (/^(?:ref|reference|商品代号|匿名编号)$/.test(text)) return { special: 'ref' };
  if (/^(?:title|name|item name|product name|商品名称|产品名称|标题)$/.test(text)) return { special: 'title' };
  if (/^(?:parentage(?: level)?|parent child)$/.test(text)) return { special: 'parentage' };
  if (/attest/.test(text) && /safety|gpsr/.test(text)) return { special: 'attestation' };
  if (SAFETY.test(text) && !NOT_SAFETY.test(text)) return { field: 'safetyInformation' };
  if (IDENTIFIER.test(text)) return { field: 'productIdentifier' };
  if (IMAGE.test(text)) return { field: 'productImage' };
  if (TYPE.test(text)) return { field: 'productType' };
  if (/\buk\b|united kingdom|英国|英代/.test(text)) return null;
  if (/^负责人/.test(text)) return { special: 'unclear' };
  const roles = [[ROLE_MANUFACTURER, 'manufacturer'], [ROLE_RESPONSIBLE, 'responsible']].filter(([r]) => text.search(r) >= 0);
  if (roles.length === 0) return null;
  if (roles.length === 2) return { special: 'unclear' };
  const [pattern, role] = roles[0];
  if (role === 'manufacturer' && /\boutside\b|欧盟外|欧盟以外/.test(text)) return { special: 'outside' };
  const rest = text.replace(pattern, ' ').replace(FILLER, ' ').replace(/\be mail\b/g, 'email').replace(/\s+/g, ' ').trim();
  if (!rest) return { role, part: 'whole' };
  const words = rest.split(' ');
  for (const [part, [strong, allowed]] of Object.entries(WORDS)) {
    if (words.some(w => strong.test(w)) && words.every(w => allowed.test(w))) return { role, part, dsa: /\bdsa\b/.test(text) };
  }
  for (const [part, rule] of Object.entries(CHINESE)) if (rule.test(rest.replaceAll(' ', ''))) return { role, part };
  return null;
}

const EMPTY = /^(?:n ?\/ ?a|na|none|null|nil|tbd|tbc|not applicable|not available|unknown|no|false|0|[-–—/.?]+|无|没有|暂无|待定|未知|否|不适用)$/i;
const filled = value => { const v = String(value ?? '').trim(); return v !== '' && !EMPTY.test(v); };
const electronic = value => /[^\s@]@[^\s@]+\.|https?:\/\/|www\./i.test(value);

const EU = new Set('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' '));
// EEA states, EU outermost regions and Northern Ireland need a human answer.
const ASK = new Set('NO IS LI XI GP MQ GF RE YT MF AX EU'.split(' '));
const ALIASES = {
  el: 'GR', uk: 'GB', england: 'GB', scotland: 'GB', wales: 'GB', 'great britain': 'GB', 'northern ireland': 'XI', usa: 'US', 'u.s.a.': 'US', 'u.s.': 'US',
  'united states of america': 'US', prc: 'CN', 'p.r.c.': 'CN', 'mainland china': 'CN', "people's republic of china": 'CN', 'p.r. china': 'CN', 中国大陆: 'CN', 中华人民共和国: 'CN',
  'hong kong': 'HK', 香港: 'HK', 中国香港: 'HK', macau: 'MO', taiwan: 'TW', 台湾: 'TW', 中国台湾: 'TW', korea: 'KR', turkey: 'TR', turkiye: 'TR', 'czech republic': 'CZ', 'the netherlands': 'NL', holland: 'NL', vietnam: 'VN'
};
let countries;
function countryCode(value) {
  if (!countries) {
    countries = new Map();
    const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
    for (const language of ['en', 'zh', 'de', 'fr', 'it', 'es']) {
      const names = new Intl.DisplayNames([language], { type: 'region', fallback: 'none' });
      for (const a of letters) for (const b of letters) {
        // Retired codes such as FX share a name with a current country.
        const name = new Intl.Locale('und-' + a + b).region === a + b && names.of(a + b);
        if (name) { countries.set(name.toLowerCase(), a + b); countries.set((a + b).toLowerCase(), a + b); }
      }
    }
    for (const [name, code] of Object.entries(ALIASES)) countries.set(name, code);
  }
  return countries.get(String(value).trim().toLowerCase());
}
/** true: outside the EU, false: inside, null: needs a human answer. */
export function outsideEU(value) {
  const code = countryCode(value);
  return !code || ASK.has(code) ? null : !EU.has(code);
}

// ---------- checking a sheet ----------

const countFields = row => new Set(row.map(classifyHeader).filter(Boolean).map(c => c.field ?? (c.role ? c.role + c.part : c.special))
  .filter(k => k !== 'unclear')).size;

function findHeader(rows) {
  let best = -1, score = 1;
  rows.slice(0, 10).forEach((row, i) => { const n = countFields(row); if (n > score) { best = i; score = n; } });
  return { best, score };
}

export async function readSheet(bytes, fileName = '') {
  if (bytes.length > LIMITS.bytes) throw new SheetError('too-large');
  let candidates;
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
    try { candidates = await readWorkbook(bytes); } catch (error) { throw error instanceof SheetError ? error : new SheetError('bad-excel'); }
  } else if (bytes[0] === 0xd0 && bytes[1] === 0xcf) {
    throw new SheetError(/\.xls$/i.test(fileName) ? 'old-excel' : 'bad-excel');
  } else {
    const text = decode(bytes).replace(/^\uFEFF/, '');
    const separator = [',', ';', '\t'].map(s => {
      const rows = parseDelimited(text, s, 10);
      return { s, score: findHeader(rows).score, width: Math.max(0, ...rows.map(r => r.length)) };
    }).sort((a, b) => b.score - a.score || b.width - a.width)[0].s;
    candidates = [{ name: '', rows: parseDelimited(text, separator, LIMITS.rows + 11) }];
    if (candidates[0].rows.length > LIMITS.rows + 10) throw new SheetError('too-many-rows');
  }
  const chosen = candidates.map(sheet => ({ ...sheet, ...findHeader(sheet.rows) })).sort((a, b) => b.score - a.score)[0];
  if (!chosen || chosen.best < 0) throw new SheetError('no-columns');
  return chosen;
}

const clean = value => String(value ?? '').replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, ' ').trim();

export function checkRows({ rows, best, name = '' }, { manufacturer = 'unknown' } = {}) {
  // Marketplace templates often repeat the column names, once for people and once for machines.
  let last = best;
  while (best > 0 && countFields(rows[best - 1]) >= 2) best--;
  while (last + 1 < Math.min(rows.length, 12) && countFields(rows[last + 1]) >= 2) last++;
  const headers = rows.slice(best, last + 1);
  const width = Math.max(...headers.map(r => r.length));
  const columns = [];
  for (let i = 0; i < width; i++) {
    const row = headers.find(r => classifyHeader(r[i] ?? ''));
    if (row) columns.push({ i, header: clean(row[i]).slice(0, 80), ...classifyHeader(row[i]) });
  }
  let data = rows.slice(last + 1).map((cells, n) => ({ number: last + 2 + n, cells: cells.map(c => String(c ?? '')) }))
    .filter(r => r.cells.some(c => c.trim()));
  if (!data.length) throw new SheetError('no-rows');

  const special = kind => columns.find(c => c.special === kind);
  let skipped = 0;
  const parentage = special('parentage');
  if (parentage) data = data.filter(r => !/^parent$/i.test((r.cells[parentage.i] ?? '').trim()) || !++skipped);
  const handle = special('handle');
  if (handle) {
    // Shopify exports repeat a product on several rows. Only the first carries the shared details, and some hold just an extra image.
    const names = headers[0].map(normalise);
    const own = names.map((n, i) => /^variant |^option ?\d+ value$|^(?:sku|barcode|price)$/.test(n) ? i : -1).filter(i => i >= 0);
    const first = new Map();
    data = data.filter(r => {
      const key = (r.cells[handle.i] ?? '').trim();
      const parent = first.get(key);
      if (!key || !parent) { first.set(key, r); return true; }
      if (own.length && !own.some(i => (r.cells[i] ?? '').trim())) { skipped++; return false; }
      for (const c of columns) if (c.field !== 'productIdentifier' && !(r.cells[c.i] ?? '').trim()) r.cells[c.i] = parent.cells[c.i] ?? '';
      return true;
    });
  }
  if (!data.length) throw new SheetError('no-rows');

  const values = column => data.map(r => r.cells[column.i] ?? '').filter(filled);
  const sources = Object.fromEntries([...BASIC, ...RESPONSIBLE, 'safetyInformation'].map(f => [f, []]));
  const whole = { manufacturer: [], responsible: [] };
  const combined = [], unclear = [];
  let country, safetyState;
  for (const column of columns) {
    const found = values(column);
    if (column.field === 'productType' && found.length && found.every(v => /^(?:simple|variable|variation|grouped|external)(?:,|$)/i.test(v.trim()))) continue;
    if (column.field === 'safetyInformation' && found.length && found.every(v => SAFETY_STATES.includes(v.trim()))) safetyState = column;
    else if (column.field) sources[column.field].push(column);
    else if (column.special === 'unclear') unclear.push(column.header);
    else if (column.role) {
      const add = part => sources[column.role + part].push(column);
      if (column.part === 'name') add('Name');
      if (column.part === 'whole') { add('Name'); whole[column.role].push(column); }
      if (column.part === 'postal') add('Postal');
      if (column.part === 'electronic') add('Electronic');
      if (column.part === 'address') add((found.length ? found.filter(electronic).length * 2 > found.length : column.dsa) ? 'Electronic' : 'Postal');
      if (column.part === 'combined') { combined.push(column.header); ['Name', 'Postal', 'Electronic'].forEach(add); }
      if (column.part === 'country' && column.role === 'manufacturer') country = column;
    }
  }
  const required = [...BASIC, ...RESPONSIBLE];
  const inFile = required.filter(f => sources[f].length);
  const outsideColumn = special('outside');
  const fallback = { 'outside-eu': true, eu: false, unknown: null }[manufacturer];
  const location = cells => {
    const flag = (cells[outsideColumn?.i] ?? '').trim().toLowerCase();
    if (/^(?:yes|true|1|是)$/.test(flag)) return true;
    if (/^(?:no|false|0|否)$/.test(flag)) return false;
    return (country && filled(cells[country.i]) ? outsideEU(cells[country.i]) : null) ?? fallback;
  };
  const refColumns = [special('ref'), ...sources.productIdentifier, handle, special('title')].filter(Boolean);
  const seen = { outside: 0, inside: 0, unknown: 0 };
  let safetyOpen = false;
  const result = data.map(({ number, cells }) => {
    const present = f => sources[f].some(c => filled(cells[c.i])) || (f.endsWith('Electronic') && whole[f.replace('Electronic', '')]?.some(c => electronic(cells[c.i] ?? '')));
    const outside = location(cells);
    seen[outside === null ? 'unknown' : outside ? 'outside' : 'inside']++;
    const absent = inFile.filter(f => !present(f));
    const state = safetyState && cells[safetyState.i]?.trim();
    const safety = present('safetyInformation') ? 'language' : state === 'reviewed_not_needed' ? 'none' : state === 'needed' ? 'missing' : 'decide';
    if (safety !== 'none') safetyOpen = true;
    const refColumn = refColumns.find(c => filled(cells[c.i]));
    return {
      row: number, ref: refColumn ? clean(cells[refColumn.i]).slice(0, 60) : '',
      missing: [...absent.filter(f => BASIC.includes(f) || outside === true), ...(safety === 'missing' ? ['safetyInformation'] : [])],
      ifOutsideEU: outside === null ? absent.filter(f => RESPONSIBLE.includes(f)) : [], safety
    };
  });
  const needsResponsible = seen.outside + seen.unknown > 0;
  const notInFile = required.filter(f => !sources[f].length && (needsResponsible || BASIC.includes(f)));
  const byField = {};
  for (const r of result) for (const kind of ['missing', 'ifOutsideEU']) for (const f of r[kind]) {
    byField[f] ??= { missing: 0, ifOutsideEU: 0, examples: [] };
    byField[f][kind]++;
    if (byField[f].examples.length < 3) byField[f].examples.push(r.ref || '#' + r.row);
  }
  const codes = adviceCodes({
    missing: new Set([...Object.keys(byField), ...notInFile.filter(f => RESPONSIBLE.includes(f))]),
    unknownLocation: seen.unknown > 0, safety: safetyOpen, notInFile
  });
  return {
    sheet: clean(name), headerRow: best + 1, rowsChecked: result.length, rowsSkipped: skipped,
    rowsWithGaps: result.filter(r => r.missing.length).length,
    rowsWithGapsIfOutsideEU: result.filter(r => r.missing.length || r.ifOutsideEU.length).length,
    manufacturerLocation: seen, byField, notInFile,
    columnsUsed: Object.fromEntries(Object.entries(sources).filter(([, v]) => v.length).map(([f, v]) => [f, v.map(c => c.header)])),
    combinedColumns: combined, unclearColumns: unclear, attestationColumn: special('attestation')?.header ?? null,
    responsibleGap: RESPONSIBLE.some(f => byField[f] || notInFile.includes(f)), advice: codes, rows: result
  };
}

export const checkFile = async (bytes, fileName, options) => checkRows(await readSheet(bytes, fileName), options);

// ---------- output ----------

export const csvCell = value => {
  let text = String(value);
  if (/^[\s]*[=+\-@]/.test(text)) text = "'" + text;
  return /[",\r\n;]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
};
const REPORT = {
  en: { head: ['Row in your file', 'Reference', 'Blank in your file', 'Also needed if the manufacturer is outside the EU', 'Warnings and safety information'],
    none: 'Reviewed, not needed', language: 'Check the wording and language', missing: 'Needed but blank', decide: 'Decide which warnings apply' },
  zh: { head: ['原文件行号', '商品编号', '文件中为空', '制造商在欧盟外时还需要', '警示和安全信息'],
    none: '已核实无需警示', language: '核对内容和语言', missing: '需要但为空', decide: '判断需要哪些警示' }
};
export function reportCsv(report, lang = 'en') {
  const t = REPORT[lang], names = list => list.map(f => LABELS[lang][f]).join('; ');
  const lines = report.rows.map(r => [r.row, r.ref, names(r.missing), names(r.ifOutsideEU), t[r.safety]]);
  return '\ufeff' + [t.head, ...lines].map(l => l.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
export const templateCsv = (lang = 'en') => {
  const l = LABELS[lang];
  const head = ['SKU', l.productType, lang === 'zh' ? '商品图片链接' : 'Product image URL', l.manufacturerName, l.manufacturerPostal, l.manufacturerElectronic,
    lang === 'zh' ? '制造商所在国家' : 'Manufacturer country', l.responsibleName, l.responsiblePostal, l.responsibleElectronic, l.safetyInformation];
  const example = ['DEMO-001', 'Ceramic mug', 'https://example.com/mug.jpg', 'Example Maker Co., Ltd.', '1 Example Road, Shenzhen', 'hello@example.com', 'China', '', '', '', ''];
  return '\ufeff' + [head, example].map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
};
const SITE = 'https://xiaochucompliance.com';
export const siteLink = (path, lang, medium, content = '') => {
  const [page, hash] = path.split('#');
  return `${SITE}${page}?lang=${lang}&utm_source=gpsr-mcp&utm_medium=${medium}&utm_campaign=sheet_check${content && '&utm_content=' + content}${hash ? '#' + hash : ''}`;
};
