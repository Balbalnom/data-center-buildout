// Numbers and phrases the page states in headlines, computed from data/*.json
// so a data update can never leave the text behind. Rounding rules are explicit.
import { CAPEX, CAPEX_TOTAL_OF, GW, GW_PRIOR, LOUDOUN, NEO_DEALS, OPPO, PJM, SHARE, TWH, TWH_RANGE } from '@/lib/data';

const WORD: Record<number, string> = { 2: 'double', 3: 'triple', 4: 'quadruple', 5: 'fivefold', 6: 'sixfold', 7: 'sevenfold', 8: 'eightfold', 9: 'ninefold', 10: 'tenfold' };
const PAST: Record<number, string> = { 2: 'doubled', 3: 'tripled', 4: 'quadrupled' };
/** 3.03 → 3; refuses ratios that are not close to a whole number, so a wrong word can't slip in. */
export function wholeMultiple(ratio: number, tolerance = 0.2) {
  const n = Math.round(ratio);
  if (Math.abs(ratio - n) > tolerance * n) throw new Error(`ratio ${ratio.toFixed(2)} is not close to ×${n}`);
  return n;
}
export const multipleWord = (r: number, tol?: number) => WORD[wholeMultiple(r, tol)];
export const multiplePast = (r: number, tol?: number) => PAST[wholeMultiple(r, tol)] ?? `grew ${WORD[wholeMultiple(r, tol)]}`;
const byYear = <T extends { y: number }>(a: T[], y: number) => {
  const p = a.find((d) => d.y === y);
  if (!p) throw new Error(`no data point for ${y}`);
  return p;
};
const fmtB = (v: number) => `$${Math.round(v)}B`;

// --- electricity
const twhFirst = TWH[0], twhLast = TWH[TWH.length - 1];
export const twh = {
  first: twhFirst, last: twhLast, range: TWH_RANGE,
  /** "tripled from 2014 to 2023" */
  grewWord: multiplePast(twhLast.v / twhFirst.v),
  /** "double or triple again by 2028" */
  againWords: [multipleWord(TWH_RANGE.lo / twhLast.v, 0.25), multipleWord(TWH_RANGE.hi / twhLast.v, 0.25)],
};
const shareLbnlLast = SHARE.filter((d) => d.by === 'LBNL').at(-1)!;
const shareLast = SHARE.at(-1)!;
export const share = {
  measured: shareLbnlLast, last: shareLast,
  /** 20% → "1 in 5" */
  oneIn: Math.round(100 / shareLast.v),
};
export const gw = {
  first: GW[0], last: GW.at(-1)!, prior: GW_PRIOR,
  grewWord: multipleWord(GW.at(-1)!.v / GW[0].v),
  /** how much the latest outlook raised the same year's figure, in % */
  revisionPct: Math.round((byYear(GW, GW_PRIOR.y).v / GW_PRIOR.v - 1) * 100),
};

// --- capex
const big = CAPEX.filter((d) => CAPEX_TOTAL_OF.includes(d.co));
if (big.length !== CAPEX_TOTAL_OF.length) throw new Error('capex total: a listed company is missing from the data');
const ratios = big.flatMap((d) => [d.g[0] / d.a, d.g[1] / d.a]);
const half = (x: number) => Math.round(x * 2) / 2;
export const capex = {
  companies: CAPEX_TOTAL_OF,
  total2025: big.reduce((s, d) => s + d.a, 0),
  total2026: [big.reduce((s, d) => s + d.g[0], 0), big.reduce((s, d) => s + d.g[1], 0)] as [number, number],
  /** "1.5 to 2 times", rounded to the nearest half */
  multipleRange: [half(Math.min(...ratios)), half(Math.max(...ratios))] as [number, number],
};
export const capexTotal2025Label = `≈${fmtB(capex.total2025)}`;
export const capexTotal2026Label = capex.total2026[0] === capex.total2026[1] ? `~${fmtB(capex.total2026[0])}` : `$${capex.total2026[0]}–${capex.total2026[1]}B`;

// --- PJM
const pjmLast = PJM.at(-1)!;
// "rose about sevenfold in two years": from the cheapest delivery year (the later
// one if tied) to the delivery year two years after it.
const minC = Math.min(...PJM.map((d) => d.c));
const fromIdx = PJM.map((d) => d.c).lastIndexOf(minC);
const jumpTo = PJM[fromIdx + 2];
if (!jumpTo) throw new Error('PJM: no delivery year two years after the cheapest one');
export const pjm = {
  last: pjmLast,
  jump: { from: PJM[fromIdx], to: jumpTo, word: multipleWord(jumpTo.c / PJM[fromIdx].c, 0.15) },
  dcSharePct: pjmLast.dc ? Math.round((pjmLast.dc / pjmLast.c) * 100) : null,
};

// --- local
export const loudoun = { last: LOUDOUN.at(-1)! };
export const neo = {
  total: Math.round(NEO_DEALS.reduce((s, d) => s + d.base + d.opt, 0)),
  buyers: [...new Set(NEO_DEALS.map((d) => d.buyer))],
  neos: [...new Set(NEO_DEALS.map((d) => d.neo))],
};
export const oppo = { first: OPPO[0], latest: OPPO.at(-1)! };
