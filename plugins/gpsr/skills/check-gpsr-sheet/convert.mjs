import { readFileSync } from 'node:fs';
const head = readFileSync(new URL('./example.csv',import.meta.url),'utf8').split(/\r?\n/)[0].split(',');
const requireRow = (ok, row) => {if(!ok) throw new Error('Invalid worksheet at row '+row+'. Use the template with anonymous flags only.')};
try {
  let raw = '';
  process.stdin.setEncoding('utf8');
  for await(const chunk of process.stdin) {
    raw += chunk;
    requireRow(raw.length <= 65536, 1);
  }
  const lines = raw.replace(/^\uFEFF/,'').replace(/(?:\r?\n)+$/,'').split(/\r?\n/);
  requireRow(lines.length >= 2 && lines.length <= 101,1);
  const sep = [',',';','\t'].find(s=>lines[0].includes(s));
  requireRow(sep,1);
  const split = row => row.split(sep).map(v=>v.trim().replace(/^"([^"]*)"$/,'$1'));
  const columns = split(lines.shift());
  requireRow(columns.length === head.length && head.every(c=>columns.includes(c)),1);
  const used = new Set();
  const items = lines.map((line,i)=>{
    const row = split(line);
    requireRow(row.length===head.length,i+2);
    const [ref,origin,safetyInfo,...flags] = head.map(c=>row[columns.indexOf(c)]);
    requireRow(/^[A-Za-z0-9_][A-Za-z0-9_-]{0,39}$/.test(ref) && !used.has(ref),i+2);
    used.add(ref);
    requireRow(['yes','no','unknown'].includes(origin) &&
      ['needed','reviewed_not_needed','unknown'].includes(safetyInfo) &&
      flags.every(x=>x==='0'||x==='1'),i+2);
    return {ref,manufacturerOutsideEU:origin==='unknown'?null:origin==='yes',safetyInfo,
      provided:head.slice(3).filter((_,j)=>flags[j]==='1')};
  });
  console.log(JSON.stringify({items}));
} catch (err) {
  console.error(err.message?.startsWith('Invalid worksheet')?err.message:'Unable to read worksheet.');
  process.exitCode=1;
}
