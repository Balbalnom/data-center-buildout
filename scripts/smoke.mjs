// Headless render check against the production build. Starts `next start`
// (run `npm run build` first), opens the page in Chromium, fails on page errors,
// empty charts or missing citations, and saves screenshots to ./screenshots.
// Run: npm run build && node scripts/smoke.mjs
// Needs: npm i --no-save playwright && npx playwright install chromium
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const OUT = path.join(process.cwd(), 'screenshots');
const PORT = process.env.PORT || '3100';
const BASE = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;
// The site is behind a shared password; CI passes throwaway values.
const USER = process.env.SITE_USER, PASS = process.env.SITE_PASSWORD;

let server = null;
if (!process.env.BASE_URL) {
  server = spawn(path.join('node_modules', '.bin', 'next'), ['start', '-p', PORT], { stdio: ['ignore', 'inherit', 'inherit'], env: process.env });
  for (let i = 0; ; i++) {
    try { await fetch(BASE); break; } catch { if (i > 120) throw new Error('next start did not come up'); await new Promise(r => setTimeout(r, 500)); }
  }
}

const problems = [];

// The gate: no credentials → 401 (or 503 if no password is configured).
if (USER && PASS) {
  const r = await fetch(BASE);
  if (r.status !== 401) problems.push(`expected 401 without a password, got ${r.status}`);
  const bad = await fetch(BASE, { headers: { Authorization: 'Basic ' + Buffer.from(`${USER}:wrong`).toString('base64') } });
  if (bad.status !== 401) problems.push(`expected 401 with a wrong password, got ${bad.status}`);
}

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...(USER && PASS ? { httpCredentials: { username: USER, password: PASS } } : {}) });
const page = await ctx.newPage();
page.on('pageerror', e => problems.push(`page error: ${e.message}`));
page.on('console', m => { if (m.type() === 'error') problems.push(`console error: ${m.text()}`); });
page.on('requestfailed', r => problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`));

const res = await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
if (!res || res.status() !== 200) problems.push(`page status ${res?.status()}`);
await page.waitForTimeout(3000);

// Each chart must have drawn something.
const CHECKS = {
  '#map3d canvas': 1, '#chTwh svg': 1, '#chShare svg': 1, '#chGw svg': 1, '#chCapex svg': 1,
  '#stateMap path': 40, '#pipe g.stage-node': 8, '#caseSvg circle': 10, '#chPjm svg': 1, '#chLoudoun svg': 1,
  '#net g.pill': 20, '#net path.link': 20, '#chNeo rect': 4, '#sources li': 100,
};
for (const [sel, min] of Object.entries(CHECKS)) {
  const n = await page.locator(sel).count();
  if (n < min) problems.push(`expected at least ${min} of "${sel}", found ${n}`);
}
const citeCount = await page.locator('a.cite').count();
if (citeCount < 150) problems.push(`only ${citeCount} citation links rendered`);
// Items that cite from data must each carry a citation.
for (const sel of ['#caseList li', '#policyList li', '#netFacts li']) {
  const missing = await page.locator(`${sel}:not(:has(a.cite))`).count();
  if (missing) problems.push(`${missing} item(s) in ${sel} have no citation`);
}
// Every citation points at a source that exists on the page.
const broken = await page.$$eval('a.cite', as => as.map(a => a.getAttribute('href')).filter(h => !document.getElementById(h.slice(1))));
if (broken.length) problems.push(`citations pointing nowhere: ${[...new Set(broken)].join(', ')}`);

// Interactions: pick a pipeline stage, filter the chains.
await page.locator('#pipe g.stage-node').nth(5).click();
if (!(await page.locator('#stageDetail').innerText()).includes('Elected board decides')) problems.push('clicking stage 6 did not update the stage detail');
await page.getByRole('radio', { name: 'Neoclouds' }).click();
await page.waitForTimeout(300);
const dimmed = await page.$$eval('#net g.pill', gs => gs.filter(g => g.getAttribute('opacity') === '0.16').length);
if (!dimmed) problems.push('the Neoclouds filter did not dim anything');
await page.getByRole('radio', { name: 'All companies' }).click();

fs.mkdirSync(OUT, { recursive: true });
await page.screenshot({ path: `${OUT}/full.png`, fullPage: true });
for (const id of ['growth', 'money', 'pipeline', 'stakes', 'ties', 'sources-sec']) {
  const el = page.locator(`#${id}`);
  if (await el.count()) await el.screenshot({ path: `${OUT}/${id}.png` }).catch(e => problems.push(`screenshot ${id}: ${e.message}`));
}
await browser.close();
server?.kill();

const real = problems.filter(p => !/favicon/.test(p));
real.forEach(p => console.log('FAIL:', p));
console.log(real.length ? `${real.length} problem(s)` : `smoke test ok (${citeCount} citations)`);
process.exit(real.length ? 1 : 0);
