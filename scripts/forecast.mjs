// Our own US power and AI-compute forecast. NOT published data: nothing here feeds the site.
// Inputs and reasoning: docs/forecast.md. Run: node scripts/forecast.mjs
const YEARS = [2026, 2027, 2028, 2029, 2030];
const BASE_GW = 47;                       // end-2025 installed US capacity (BNEF)
const ADDS = {                            // GW added per year
  low: [13, 12, 10, 9, 8],                // stalls near the 12 GW added in the year to Aug 2026, then fades
  central: [15, 18, 17, 15, 13],          // judgment, see docs
  high: [17, 28, 20, 19, 17],             // Goldman to 2027 (64, 92 GW), then up to Berkeley Lab's ~148 GW
};
const LOAD = 0.6;                         // average draw / installed capacity
const AI_SHARE = 0.75;                    // share of new capacity used for AI (assumption)
const AI_2026 = 25;                       // US AI compute, end-2026, million H100e (from Epoch arrivals)
const DENSITY = [null, 1.3, 1.9, 2.6, 3.5]; // million H100e per new facility GW (assumption; Abilene, GB200, is about 0.85)
const f = (v, d = 0) => v.toFixed(d).padStart(7);

for (const [name, adds] of Object.entries(ADDS)) {
  let gw = BASE_GW, ai = AI_2026;
  console.log(`\n${name}\n   year     GW    TWh  M H100e`);
  adds.forEach((a, i) => {
    const prev = gw; gw += a;
    if (i) ai += a * AI_SHARE * DENSITY[i];
    console.log(`   ${YEARS[i]}${f(gw)}${f(((prev + gw) / 2) * LOAD * 8.76)}${f(ai)}`);
  });
}
const trend = AI_2026 * 2 ** (12 / 9);
console.log(`\nchips-only trend (doubling every 9 months), end-2027: ${trend.toFixed(0)}M H100e`);
console.log(`total GW that would need in 2027: ${((trend - AI_2026) / DENSITY[1] / AI_SHARE).toFixed(0)}`);

// Global GW: live now, contracted, end-2027 low/central/high. Landlords excluded to limit double counting.
const NEO = {
  CoreWeave: [1.7, 4.6, 2.6, 3.0, 3.4], Crusoe: [1.2, 4.9, 1.4, 1.7, 2.1], Nebius: [0.4, 4.0, 1.0, 1.4, 1.7],
  IREN: [0.09, 0.3, 0.4, 0.7, 1.0], Nscale: [0.11, 1.37, 0.2, 0.4, 0.6], Lambda: [null, 0.35, 0.1, 0.2, 0.4],
};
const sum = (i) => Object.values(NEO).reduce((s, r) => s + (r[i] ?? 0), 0);
console.log('\nneoclouds    live contracted | end-2027 low central high');
for (const [k, r] of Object.entries(NEO)) console.log(k.padEnd(10), r.map((v) => (v ?? 'n/a').toString().padStart(6)).join(' '));
console.log('total'.padEnd(10), [0, 1, 2, 3, 4].map((i) => f(sum(i), 1)).join(''));
console.log(`live / contracted: ${((sum(0) / sum(1)) * 100).toFixed(0)}%`);
console.log(`revenue per live GW, $B/yr: CoreWeave exit-2026 ${(20.5 / 1.85).toFixed(1)}, IREN ${(1 / 0.093).toFixed(1)}`);
console.log(`Nebius GW implied: Q3 2026 ${((0.981 * 4) / 11).toFixed(2)}, 2027 average ${(12.5 / 11).toFixed(2)}`);
