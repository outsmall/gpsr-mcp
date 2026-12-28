// Puts core.mjs inside web/source.html so the page is one file with no requests. Run: node scripts/build-web.mjs
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
export function build() {
  const core = read('../core.mjs').replace(/^export /gm, '');
  const page = read('../web/source.html').replace('/*CORE*/', () => core);
  const script = page.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  const hash = createHash('sha256').update(script).digest('base64');
  return page.replace('<!--CSP-->', () => `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(new URL('../web/gpsr-check.html', import.meta.url), build());
