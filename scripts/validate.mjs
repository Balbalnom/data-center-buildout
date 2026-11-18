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
warns.forEach(w => console.log('warn:', w));
errors.forEach(e => console.log('ERROR:', e));
if (errors.length) { console.log(`${errors.length} error(s)`); process.exit(1); }
console.log('ok');
