// Data integrity checks. Run: node scripts/validate.mjs
// Fails (exit 1) on errors; prints warnings that do not fail the build.
import fs from 'fs';
const errors = [], warns = [];
const err = m => errors.push(m), warn = m => warns.push(m);
const read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { err(`${f}: invalid JSON (${e.message})`); return null; } };

// every data/*.json file is checked
const FILES = fs.readdirSync('data').filter(f => f.endsWith('.json')).map(f => f.replace(/\.json$/, ''));
const D = Object.fromEntries(FILES.map(f => [f, read(`data/${f}.json`)]));
// Every .ts/.tsx/.js file under app/, components/ and lib/ (citations live in JSX).
const walkDir = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walkDir(`${d}/${e.name}`) : /\.(tsx?|jsx?)$/.test(e.name) ? [`${d}/${e.name}`] : []);
const CODE = ['app', 'components', 'lib'].filter(d => fs.existsSync(d)).flatMap(walkDir).map(f => [f, fs.readFileSync(f, 'utf8')]);
const TYPES = new Set(['official','research','industry','news','trade','legal']);

// --- sources
const ids = new Set();
for (const s of D.sources?.sources ?? []) {
  if (!/^[a-z0-9_]+$/.test(s.id)) err(`source id "${s.id}" must be lowercase letters, digits, _`);
  if (ids.has(s.id)) err(`duplicate source id ${s.id}`);
  ids.add(s.id);
  if (!TYPES.has(s.type)) err(`source ${s.id}: unknown type "${s.type}"`);
  if (!/^https:\/\//.test(s.url)) err(`source ${s.id}: url must be https`);
  if (!s.title || s.title.length < 10) err(`source ${s.id}: title too short`);
  if (s.relay && !s.original) warn(`source ${s.id}: relays another outlet; link the original if possible`);
}
// --- every reference resolves
const used = new Set();
const ref = (k, where) => { used.add(k); if (!ids.has(k)) err(`${where}: unknown source "${k}"`); };
const walk = (o, where) => {
  if (Array.isArray(o)) return o.forEach((v, i) => walk(v, `${where}[${i}]`));
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
    if (k === 'src' && Array.isArray(v)) v.forEach(x => ref(x, where));
    else walk(v, `${where}.${k}`);
  }
  // No markup in data text: charts render it inside tooltips. Escaping already
  // neutralizes it; this keeps scraped HTML out of the data in the first place.
  else if (typeof o === 'string' && /[<>]/.test(o)) err(`${where}: contains < or > ("${o.slice(0, 60)}")`);
};
for (const f of FILES) if (D[f]) walk(D[f], f);
for (const [f, code] of CODE) {
  // <Cite ids={['a', 'b']} /> and src: ['a'] arrays in code
  for (const m of code.matchAll(/<Cite\s+(?:key="[^"]*"\s+)?ids=\{\[([^\]]*)\]\}/g)) {
    const keys = [...m[1].matchAll(/'([a-z0-9_]+)'/g)].map(k => k[1]);
    // ids={[...row.src]} is fine (data is checked above); only a literally empty list is an error
    if (!keys.length && !m[1].trim()) err(`${f}: <Cite> with an empty id list`);
    keys.forEach(k => ref(k, `${f} <Cite>`));
  }
  for (const m of code.matchAll(/src:\s*\[([^\]]*)\]/g)) for (const k of m[1].matchAll(/'([a-z0-9_]+)'/g)) ref(k[1], `${f} src`);
  // a citation with no ids renders nothing; that is how 7 citations went missing once
  for (const m of code.matchAll(/<Cite\s*\/>|<Cite\s+ids=\{\s*\}|\bcite\(\s*\)/g)) err(`${f}: citation with no source ids ("${m[0]}")`);
}
for (const id of ids) if (!used.has(id)) warn(`source ${id} is never cited`);

// --- metrics: every series names a defined metric; every definition is used
const METRICS = D.definitions?.metrics ?? {};
for (const [id, m] of Object.entries(METRICS)) {
  if (!m.label || !m.unit || !m.definition || m.definition.length < 30) err(`definitions: ${id} needs label, unit and a full definition`);
}
const usedMetrics = new Set();
const walkMetric = (o, where) => {
  if (Array.isArray(o)) return o.forEach((v, i) => walkMetric(v, `${where}[${i}]`));
  if (!o || typeof o !== 'object') return;
  for (const [k, v] of Object.entries(o)) {
    if (/^(metric|price_metric)$/.test(k)) { usedMetrics.add(v); if (!METRICS[v]) err(`${where}.${k}: metric "${v}" is not in data/definitions.json`); }
    else walkMetric(v, `${where}.${k}`);
  }
  // a numeric series must say what it measures, so series with different definitions can't be mixed silently
  for (const key of ['points', 'rows', 'quarters', 'deals', 'auctions', 'companies'])
    if (Array.isArray(o[key]) && o[key].some(r => typeof r === 'object' && Object.values(r).some(v => typeof v === 'number')) && !o.metric)
      err(`${where}: "${key}" holds numbers but has no "metric"`);
};
for (const f of FILES) if (f !== 'definitions' && D[f]) walkMetric(D[f], f);
for (const id of Object.keys(METRICS)) if (!usedMetrics.has(id)) warn(`definitions: metric ${id} is not used by any data file`);

// --- corrections log: dated, written out, newest first
const corr = D.corrections?.entries ?? [];
corr.forEach((c, i) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date ?? '')) err(`corrections[${i}]: date must be YYYY-MM-DD`);
  if (!c.what || c.what.length < 30) err(`corrections[${i}]: describe what changed`);
  if (i && c.date > corr[i - 1].date) err(`corrections[${i}]: entries must be newest first`);
});

// --- evidence: the passage each figure came from (see docs/data.md)
// Each row with "src" may carry evidence: [{src, quote | (locator + shown), accessed, archive?, note?}]
const TODAY = new Date().toISOString().slice(0, 10);
const daysAgo = d => (Date.parse(TODAY) - Date.parse(d)) / 864e5;
let sourcedRows = 0, evidencedRows = 0;
const unevidenced = [];
const walkEvidence = (o, where) => {
  if (Array.isArray(o)) return o.forEach((v, i) => walkEvidence(v, `${where}[${i}]`));
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o.src) && !['sources', 'corrections'].includes(where.split('.')[0])) {
    sourcedRows++;
    if (Array.isArray(o.evidence) && o.evidence.length) evidencedRows++; else unevidenced.push(where);
  }
  if (o.evidence !== undefined) {
    if (!Array.isArray(o.evidence)) err(`${where}.evidence must be a list`);
    else o.evidence.forEach((e, i) => {
      const at = `${where}.evidence[${i}]`;
      if (!Array.isArray(o.src) || !o.src.includes(e.src)) err(`${at}: src "${e.src}" is not one of this row's sources`);
      if (e.quote !== undefined) {
        const words = e.quote.trim().split(/\s+/).length;
        if (e.quote.length < 10 || words > 40) err(`${at}: quote must be a short verbatim excerpt (10 characters to 40 words)`);
      } else if (!(e.locator && e.shown)) err(`${at}: needs a quote, or a locator plus the value as shown`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(e.accessed ?? '') || daysAgo(e.accessed) < 0) err(`${at}: accessed must be a past date YYYY-MM-DD`);
      else if (daysAgo(e.accessed) > 365) warn(`${at}: checked more than a year ago (${e.accessed}); re-verify`);
      if (e.archive && !/^https:\/\/web\.archive\.org\//.test(e.archive)) err(`${at}: archive must be a web.archive.org link`);
    });
  }
  for (const [k, v] of Object.entries(o)) if (k !== 'evidence') walkEvidence(v, `${where}.${k}`);
};
for (const f of FILES) if (D[f]) walkEvidence(D[f], f);

// --- sourcing strength for claims about named companies and sites:
// at least one official, legal or research source, or two sources on different sites
const host = id => { try { return new URL(D.sources.sources.find(s => s.id === id).url).hostname.replace(/^www\./, ''); } catch { return id; } };
const typeOf = id => D.sources.sources.find(s => s.id === id)?.type;
const strong = src => src.some(id => ['official', 'legal', 'research'].includes(typeOf(id))) || new Set(src.map(host)).size >= 2;
const weak = [
  ...(D.chains?.links ?? []).filter(l => !strong(l.src)).map(l => `chains: ${l.s} → ${l.t} (${l.type}) [${l.src.join(', ')}]`),
  ...(D.map?.events ?? []).filter(e => !strong(e.src)).map(e => `map event ${e.id} [${e.src.join(', ')}]`),
];

// --- locations: each map event must fall inside the state named in "place" (needs npm ci)
try {
  const [{ feature }, d3geo] = await Promise.all([import('topojson-client'), import('d3')]);
  const us = JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json', 'utf8'));
  const FIPS = {AL:'01',AK:'02',AZ:'04',AR:'05',CA:'06',CO:'08',CT:'09',DE:'10',DC:'11',FL:'12',GA:'13',HI:'15',ID:'16',IL:'17',IN:'18',IA:'19',KS:'20',KY:'21',LA:'22',ME:'23',MD:'24',MA:'25',MI:'26',MN:'27',MS:'28',MO:'29',MT:'30',NE:'31',NV:'32',NH:'33',NJ:'34',NM:'35',NY:'36',NC:'37',ND:'38',OH:'39',OK:'40',OR:'41',PA:'42',RI:'44',SC:'45',SD:'46',TN:'47',TX:'48',UT:'49',VT:'50',VA:'51',WA:'53',WV:'54',WI:'55',WY:'56'};
  const states = feature(us, us.objects.states).features;
  for (const e of D.map?.events ?? []) {
    const code = (e.place.match(/,\s*([A-Z]{2})\s*$/) || [])[1];
    if (!code) { err(`map event ${e.id}: place "${e.place}" must end with a state code, e.g. ", VA"`); continue; }
    const st = states.find(f => f.id === FIPS[code]);
    if (!st) err(`map event ${e.id}: unknown state ${code}`);
    else if (!d3geo.geoContains(st, [e.lon, e.lat])) err(`map event ${e.id}: ${e.lat}, ${e.lon} is not inside ${code}`);
  }
} catch (e) { warn(`location check skipped (run npm ci first): ${e.message}`); }

// --- chains
const nodes = new Map();
for (const n of D.chains?.nodes ?? []) { if (nodes.has(n.id)) err(`chains: duplicate node ${n.id}`); nodes.set(n.id, n); }
for (const [i, l] of (D.chains?.links ?? []).entries()) {
  if (!nodes.has(l.s)) err(`chains link ${i}: unknown source node ${l.s}`);
  if (!nodes.has(l.t)) err(`chains link ${i}: unknown target node ${l.t}`);
  if (!l.src?.length) err(`chains link ${l.s}->${l.t}: no source`);
  if (!l.text) err(`chains link ${l.s}->${l.t}: no description`);
}
for (const n of nodes.values()) if (!(D.chains.links.some(l => l.s === n.id || l.t === n.id))) warn(`chains: node ${n.id} has no links`);

// --- map events
for (const e of D.map?.events ?? []) {
  if (!(e.lat > 18 && e.lat < 72 && e.lon < -60 && e.lon > -180)) err(`map event ${e.id}: lat/lon outside the US`);
  if (!['built','planned','blocked','approved'].includes(e.kind)) err(`map event ${e.id}: bad kind ${e.kind}`);
  if (!e.src?.length) err(`map event ${e.id}: no source`);
}
// --- dates
for (const f of FILES) if (D[f] && !/^\d{4}-\d{2}-\d{2}$/.test(D[f].updated ?? '')) err(`data/${f}.json: "updated" must be YYYY-MM-DD`);

const c = {}; for (const s of D.sources?.sources ?? []) c[s.type] = (c[s.type] || 0) + 1;
console.log(`sources: ${ids.size} (${Object.entries(c).map(([k, v]) => `${k} ${v}`).join(', ')}); chain nodes ${nodes.size}, links ${D.chains?.links?.length}`);
// --- ratchet: quality can only go up. Raise min_evidence_rows / lower max_weak_claims
// in scripts/quality-baseline.json when you improve the data.
const BASE = JSON.parse(fs.readFileSync('scripts/quality-baseline.json', 'utf8'));
if (evidencedRows < BASE.min_evidence_rows) err(`evidence: ${evidencedRows} rows have evidence, below the baseline of ${BASE.min_evidence_rows}; evidence was removed`);
if (weak.length > BASE.max_weak_claims) err(`sourcing: ${weak.length} claims rest on a single non-official source, above the baseline of ${BASE.max_weak_claims}; add an official source or a second independent one`);
if (evidencedRows > BASE.min_evidence_rows || weak.length < BASE.max_weak_claims)
  console.log(`ratchet: quality improved; set min_evidence_rows to ${evidencedRows} and max_weak_claims to ${weak.length} in scripts/quality-baseline.json`);
console.log(`evidence: ${evidencedRows} of ${sourcedRows} sourced rows (${Math.round(100 * evidencedRows / Math.max(1, sourcedRows))}%); weak claims: ${weak.length}`);
if (process.argv.includes('--report')) {
  console.log('\nRows without evidence:'); unevidenced.forEach(w => console.log('  ' + w));
  console.log('\nClaims resting on one non-official source:'); weak.forEach(w => console.log('  ' + w));
}
warns.forEach(w => console.log('warn:', w));
errors.forEach(e => console.log('ERROR:', e));
if (errors.length) { console.log(`${errors.length} error(s)`); process.exit(1); }
console.log('ok');
