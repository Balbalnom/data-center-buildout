// Headless render check. Serves the repo, opens the page in Chromium,
// fails on page errors or empty charts, and saves screenshots to ./screenshots.
// Run: node scripts/smoke.mjs   (needs: npm i --no-save playwright && npx playwright install chromium)
import http from 'http';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const ROOT = process.cwd(), OUT = path.join(ROOT, 'screenshots');
const TYPES = { '.html':'text/html', '.json':'application/json', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/`;

const problems = [];
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', e => problems.push(`page error: ${e.message}`));
page.on('console', m => { if (m.type() === 'error') problems.push(`console error: ${m.text()}`); });
page.on('requestfailed', r => problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`));

await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

// Each chart must have drawn something.
const CHECKS = {
  '#map3d canvas': 1, '#chTwh svg': 1, '#chShare svg': 1, '#chGw svg': 1, '#chCapex svg': 1,
  '#stateMap path': 40, '#chPjm svg': 1, '#chLoudoun svg': 1, '#net g.pill': 20, '#net path.link': 20, '#chNeo rect': 4,
};
for (const [sel, min] of Object.entries(CHECKS)) {
  const n = await page.locator(sel).count();
  if (n < min) problems.push(`expected at least ${min} of "${sel}", found ${n}`);
}
const citeCount = await page.locator('a.cite, sup a').count();
if (citeCount < 50) problems.push(`only ${citeCount} citation links rendered`);

fs.mkdirSync(OUT, { recursive: true });
await page.screenshot({ path: `${OUT}/full.png`, fullPage: true });
for (const id of ['growth', 'money', 'pipeline', 'stakes', 'ties', 'sources-sec']) {
  const el = page.locator(`#${id}`);
  if (await el.count()) await el.screenshot({ path: `${OUT}/${id}.png` }).catch(e => problems.push(`screenshot ${id}: ${e.message}`));
}
await browser.close(); server.close();

// Ignore noise that is not ours (e.g. favicon).
const real = problems.filter(p => !/favicon/.test(p));
real.forEach(p => console.log('FAIL:', p));
console.log(real.length ? `${real.length} problem(s)` : 'smoke test ok');
process.exit(real.length ? 1 : 0);
