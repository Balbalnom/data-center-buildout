// Monthly source check. Visits every source, confirms each recorded quote is
// still on the page, and looks up an Internet Archive copy. Writes a Markdown
// report; it never changes data unless run with --write (which only fills in
// missing archive links for evidence, for a human to review in a PR).
//
//   node scripts/verify-sources.mjs [--report verify-report.md] [--write]
//
// Exit code is always 0: problems go into the report (and, in CI, an issue).
import fs from 'fs';

const args = process.argv.slice(2);
const reportPath = args.includes('--report') ? args[args.indexOf('--report') + 1] : null;
const WRITE = args.includes('--write');
const UA = 'Mozilla/5.0 (compatible; data-center-buildout source check; +https://github.com/Balbalnom/data-center-buildout)';

const FILES = fs.readdirSync('data').filter((f) => f.endsWith('.json'));
const data = Object.fromEntries(FILES.map((f) => [f, JSON.parse(fs.readFileSync(`data/${f}`, 'utf8'))]));
const sources = data['sources.json'].sources;

// Collect every evidence entry, keyed by source id.
const evidence = {};
const walk = (o, where, file) => {
  if (Array.isArray(o)) return o.forEach((v, i) => walk(v, `${where}[${i}]`, file));
  if (!o || typeof o !== 'object') return;
  for (const e of Array.isArray(o.evidence) ? o.evidence : []) (evidence[e.src] ||= []).push({ e, where, file });
  for (const [k, v] of Object.entries(o)) if (k !== 'evidence') walk(v, `${where}.${k}`, file);
};
for (const f of FILES) walk(data[f], f.replace('.json', ''), f);

// Compare text loosely: case, curly quotes, dashes, entities and spacing don't matter.
const norm = (s) =>
  s.toLowerCase()
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;|&#34;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;|&#8217;|&#8216;/g, "'").replace(/&ldquo;|&rdquo;|&#8220;|&#8221;/g, '"')
    .replace(/&ndash;|&mdash;|&#8211;|&#8212;/g, '-')
    .replace(/[‘’′]/g, "'").replace(/[“”]/g, '"').replace(/[–—−]/g, '-')
    .replace(/\s+/g, ' ').trim();
const pageText = (html) => norm(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));

async function get(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 25000);
  try {
    const r = await fetch(url, { redirect: 'follow', signal: ctl.signal, headers: { 'User-Agent': UA, Accept: 'text/html,application/pdf;q=0.9,*/*;q=0.8' } });
    const type = r.headers.get('content-type') || '';
    const body = type.includes('pdf') ? '' : await r.text();
    return { status: r.status, type, body, finalUrl: r.url };
  } catch (e) {
    return { status: 0, type: '', body: '', error: e.name === 'AbortError' ? 'timed out' : e.message };
  } finally {
    clearTimeout(t);
  }
}

async function archived(url) {
  const r = await get(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`);
  try { return JSON.parse(r.body)?.archived_snapshots?.closest?.url?.replace(/^http:/, 'https:') ?? null; } catch { return null; }
}

const results = [];
const queue = [...sources];
async function worker() {
  for (let s; (s = queue.shift()); ) {
    const page = await get(s.url);
    const snap = await archived(s.url);
    const checks = (evidence[s.id] || []).map(({ e, where, file }) => {
      let state;
      if (!e.quote) state = 'table value: check by hand';
      else if (page.type.includes('pdf')) state = 'PDF: check by hand';
      else if (page.status !== 200 || !page.body) state = 'page not readable';
      else state = pageText(page.body).includes(norm(e.quote)) ? 'found' : 'NOT FOUND';
      if (WRITE && snap && !e.archive) e.archive = snap;
      return { where, file, state, quote: e.quote };
    });
    results.push({ s, page, snap, checks });
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
results.sort((a, b) => sources.indexOf(a.s) - sources.indexOf(b.s));

if (WRITE) for (const f of FILES) fs.writeFileSync(`data/${f}`, JSON.stringify(data[f], null, 1) + '\n');

// ---- report
const broken = results.filter((r) => r.page.status >= 400 && r.page.status !== 403 && r.page.status !== 429 || r.page.status === 0 && !/timed out/.test(r.page.error || ''));
const blocked = results.filter((r) => [401, 403, 429].includes(r.page.status) || /timed out/.test(r.page.error || ''));
const missing = results.flatMap((r) => r.checks.filter((c) => c.state === 'NOT FOUND').map((c) => ({ ...c, s: r.s })));
const manual = results.flatMap((r) => r.checks.filter((c) => /by hand|not readable/.test(c.state)).map((c) => ({ ...c, s: r.s })));
const noArchive = results.filter((r) => !r.snap);
const found = results.flatMap((r) => r.checks).filter((c) => c.state === 'found').length;

const lines = [
  `# Source check, ${new Date().toISOString().slice(0, 10)}`,
  '',
  `${results.length} sources checked. ${found} recorded quotes found on their pages.`,
  '',
  `## Broken links (${broken.length})`,
  ...broken.map((r) => `- \`${r.s.id}\` ${r.page.status || r.page.error}: ${r.s.url}`),
  '',
  `## Quotes no longer on the page (${missing.length})`,
  'The page may have been edited or the figure revised. Recheck the number against the source.',
  ...missing.map((m) => `- \`${m.s.id}\` in \`${m.where}\`: "${m.quote}"`),
  '',
  `## Need a person to check (${manual.length})`,
  'PDFs, tables and pages that block automated readers.',
  ...manual.map((m) => `- \`${m.s.id}\` in \`${m.where}\`: ${m.state}`),
  '',
  `## Sites that blocked the checker (${blocked.length})`,
  ...blocked.map((r) => `- \`${r.s.id}\` ${r.page.status || r.page.error}: ${r.s.url}`),
  '',
  `## No Internet Archive copy yet (${noArchive.length})`,
  'Save these at https://web.archive.org/save so the cited version survives.',
  ...noArchive.map((r) => `- \`${r.s.id}\`: ${r.s.url}`),
];
const md = lines.join('\n') + '\n';
if (reportPath) fs.writeFileSync(reportPath, md);
console.log(md);
console.log(`summary: broken=${broken.length} missing_quotes=${missing.length} manual=${manual.length} blocked=${blocked.length} no_archive=${noArchive.length}`);
