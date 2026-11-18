// Section 5: layered chains from chipmaker to site. Read left to right.
// Rule: a buyer's chain passes through a neocloud only where a source ties that
// buyer to the site (link.for); chipmakers link one hop, to companies, not sites.
import * as d3 from 'd3';
import { NODES, LINKS, CO, NEO_C, CHIP_C, KIND_LABEL, type ChainNode, type LinkType, type ColKey } from '@/lib/data';
import { showTip, moveTip, hideTip, html, MONO } from './tip';

export const NCOL: { key: ColKey; title: string; x: number; w: number }[] = [
  { key: 'chip', title: 'MAKES THE CHIPS', x: 12, w: 118 },
  { key: 'buyer', title: 'PAYS FOR OR USES IT', x: 190, w: 140 },
  { key: 'neo', title: 'RENTS OUT AI COMPUTING', x: 390, w: 140 },
  { key: 'mid', title: 'BUILDS, HOLDS LAND OR FILES', x: 590, w: 205 },
  { key: 'site', title: 'WHERE IT LANDS', x: 855, w: 300 },
];
export const LTYPE: Record<LinkType, { label: string; dash: string | null; chip?: boolean }> = {
  owns: { label: 'Owns or operates', dash: null },
  rent: { label: 'Rents or leases from', dash: '7 4' },
  dev: { label: 'Builds it', dash: '9 3 2 3' },
  llc: { label: 'Files through an LLC or NDA', dash: '1 5' },
  supply: { label: 'Sells chips to', dash: null, chip: true },
  invest: { label: 'Invests in', dash: '4 3', chip: true },
};
const SITE_ST: Record<string, string> = { built: 'ONLINE', planned: 'BUILDING', approved: 'IN PROCESS', blocked: 'STOPPED' };

export const BUYERS = NODES.filter((n) => n.col === 'buyer');

type N = ChainNode & { y: number };
type L = { s: N; t: N; type: LinkType; txt: string; src: string[]; forB?: string[] };

export function drawChains(el: SVGSVGElement) {
  const W = NCOL[NCOL.length - 1].x + NCOL[NCOL.length - 1].w + 12, TOP = 52, ROW = 31, GAP = 12, PH = 24;
  const byId: Record<string, N> = {};
  NODES.forEach((n) => (byId[n.id] = { ...n, y: 0 }));
  const colOf = (k: ColKey) => NCOL.find((c) => c.key === k)!;
  let y = TOP;
  NODES.filter((n) => n.col === 'site').forEach((n, i) => { if (n.gap && i) y += GAP; byId[n.id].y = y; y += ROW; });
  const H = y + 4;
  const links: L[] = LINKS.map((l) => ({ s: byId[l.s], t: byId[l.t], type: l.type, txt: l.text, src: l.src, forB: l.for }));
  const outs = (id: string) => links.filter((l) => l.s.id === id).map((l) => l.t);
  const mean = (a: number[]) => a.reduce((p, c) => p + c, 0) / a.length;
  const spread = (list: N[], gap: number) => {
    list.sort((a, b) => a.y - b.y);
    for (let i = 1; i < list.length; i++) list[i].y = Math.max(list[i].y, list[i - 1].y + gap);
    const over = list.length ? list[list.length - 1].y - (H - ROW) : 0;
    if (over > 0) { list[list.length - 1].y -= over; for (let i = list.length - 2; i >= 0; i--) list[i].y = Math.min(list[i].y, list[i + 1].y - gap); }
    list.forEach((n) => (n.y = Math.max(TOP, n.y)));
  };
  // place each column at the mean height of what it points to, right to left
  ([['mid', ROW], ['neo', ROW * 1.6], ['buyer', ROW * 1.3], ['chip', ROW * 1.6]] as const).forEach(([col, gap]) => {
    const list = NODES.filter((n) => n.col === col).map((n) => byId[n.id]);
    list.forEach((n) => (n.y = mean(outs(n.id).map((t) => t.y))));
    spread(list, gap);
  });

  const svg = d3.select(el).attr('viewBox', `0 0 ${W} ${H}`).attr('preserveAspectRatio', 'xMidYMin meet');
  NCOL.forEach((c) => {
    svg.append('text').attr('x', c.x).attr('y', 18).attr('fill', '#7f8a97').style('font-family', MONO).attr('font-size', 11.5).attr('letter-spacing', '.06em').text(c.title);
    svg.append('line').attr('x1', c.x).attr('x2', c.x + c.w).attr('y1', 27).attr('y2', 27).attr('stroke', '#26303c');
  });
  const ex = (n: N) => { const c = colOf(n.col); return { l: c.x, r: c.x + c.w }; };
  const CI = (k: ColKey) => NCOL.findIndex((c) => c.key === k);
  const pathOf = (l: L) => {
    const x1 = ex(l.s).r, x2 = ex(l.t).l, y1 = l.s.y, y2 = l.t.y;
    if (CI(l.t.col) - CI(l.s.col) > 1) { // skip a column: bend in the first gap, then run level past the middle boxes
      const xm = NCOL[CI(l.s.col) + 1].x + 10, dx = (xm - x1) * 0.6;
      return `M${x1},${y1}C${x1 + dx},${y1} ${xm - dx},${y2} ${xm},${y2}L${x2},${y2}`;
    }
    const dx = (x2 - x1) * 0.5;
    return `M${x1},${y1}C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
  };
  const colorOf = (l: L) => (l.s.kind === 'chip' ? CHIP_C : CO[l.s.id] || (l.s.kind === 'neo' ? NEO_C : '#8a939e'));
  const lg = svg.append('g').attr('fill', 'none');
  const link = lg.selectAll<SVGPathElement, L>('path.link').data(links).join('path').attr('class', 'link').attr('d', pathOf)
    .attr('stroke', colorOf).attr('stroke-opacity', 0.55).attr('stroke-width', 1.8).attr('stroke-dasharray', (l) => LTYPE[l.type].dash);
  lg.selectAll<SVGPathElement, L>('path.hit').data(links).join('path').attr('class', 'hit').attr('d', pathOf)
    .attr('stroke', 'transparent').attr('stroke-width', 12).style('cursor', 'pointer')
    .on('mouseenter', (e: MouseEvent, l) => {
      showTip(html`<b>${l.s.label} → ${l.t.label}</b><br>${LTYPE[l.type].label}: ${l.txt}<br><span style="color:#7f8a97">Click to jump to the source</span>`, e);
      highlight(new Set([l.s.id, l.t.id]), new Set([l]));
    })
    .on('mousemove', moveTip).on('mouseleave', () => { hideTip(); applyFilter(); })
    .on('click', (_e, l) => { window.location.hash = 's-' + l.src[0]; });

  const node = svg.append('g').selectAll<SVGGElement, N>('g').data(Object.values(byId)).join('g').attr('class', 'pill')
    .attr('transform', (d) => `translate(${colOf(d.col).x},${d.y - PH / 2})`);
  node.each(function (d) {
    const g = d3.select(this), w = colOf(d.col).w;
    if (d.kind === 'company') {
      g.append('rect').attr('width', w).attr('height', PH + 2).attr('y', -1).attr('rx', 5).attr('fill', CO[d.id]);
      g.append('text').attr('x', 10).attr('y', PH / 2 + 5).attr('font-size', 14).attr('font-weight', 600).attr('fill', '#0b0f14').text(d.label);
    } else if (d.col === 'site') {
      g.append('rect').attr('width', w).attr('height', PH).attr('rx', 5).attr('fill', '#1b222b').attr('stroke', '#26303c');
      const cx = 12, cy = PH / 2;
      if (d.status === 'blocked') {
        g.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 5.5).attr('fill', 'none').attr('stroke', '#b4bcc6').attr('stroke-width', 1.5);
        g.append('path').attr('d', `M${cx - 3},${cy - 3}L${cx + 3},${cy + 3}M${cx + 3},${cy - 3}L${cx - 3},${cy + 3}`).attr('stroke', '#eef0f2').attr('stroke-width', 1.6);
      } else {
        g.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 5.5).attr('fill', d.status === 'built' ? '#eef0f2' : 'none')
          .attr('stroke', d.status === 'approved' ? '#7f8a97' : '#b4bcc6').attr('stroke-width', 1.8)
          .attr('stroke-dasharray', d.status === 'approved' ? '2 2' : null);
      }
      g.append('text').attr('x', 24).attr('y', PH / 2 + 4.5).attr('font-size', 13).attr('fill', '#eef0f2').text(d.label);
      g.append('text').attr('x', w - 8).attr('y', PH / 2 + 4).attr('text-anchor', 'end').style('font-family', MONO).attr('font-size', 10)
        .attr('letter-spacing', '.05em').attr('fill', '#7f8a97').text(SITE_ST[d.status ?? ''] ?? '');
    } else if (d.kind === 'chip') {
      g.append('rect').attr('width', w).attr('height', PH + 2).attr('y', -1).attr('rx', 5).attr('fill', '#2b2414').attr('stroke', CHIP_C).attr('stroke-width', 1.6);
      g.append('text').attr('x', 10).attr('y', PH / 2 + 5).attr('font-size', 14).attr('font-weight', 600).attr('fill', '#f3dc9a').text(d.label);
    } else {
      const neo = d.kind === 'neo';
      g.append('rect').attr('width', w).attr('height', PH).attr('rx', 5).attr('fill', neo ? '#12313a' : '#1b222b')
        .attr('stroke', neo ? NEO_C : d.kind === 'llc' ? '#7f8a97' : '#4a5563').attr('stroke-width', neo ? 1.6 : 1.2)
        .attr('stroke-dasharray', d.kind === 'llc' ? '3 3' : null);
      g.append('text').attr('x', 10).attr('y', PH / 2 + 4.5).attr('font-size', 13).attr('font-weight', neo ? 600 : 400)
        .attr('fill', neo ? '#bfeef3' : '#d5dae0').text(d.label);
    }
  });
  node.on('mouseenter', (e: MouseEvent, d) => {
    const ids = new Set([...down(d.id, new Set(), d.kind === 'company' ? d.id : null), ...up(d.id)]);
    highlight(ids, new Set(links.filter((l) => ids.has(l.s.id) && ids.has(l.t.id))));
    const st = d.col === 'site' && d.status ? KIND_LABEL[d.status]
      : d.kind === 'chip' ? 'Chipmaker' : d.kind === 'neo' ? 'Neocloud' : d.kind === 'llc' ? 'LLC or NDA layer' : d.kind === 'dev' ? 'Developer or landlord' : 'Company';
    showTip(html`<b>${d.label}</b><br>${st}${d.note ? html`<br>${d.note}` : ''}`, e);
  }).on('mousemove', moveTip).on('mouseleave', () => { hideTip(); applyFilter(); });

  function down(id: string, seen = new Set<string>(), buyer: string | null = null): Set<string> {
    seen.add(id); const n = byId[id];
    links.filter((l) => l.s.id === id).forEach((l) => {
      if (n.kind === 'neo' && buyer && !(l.forB || []).includes(buyer)) return;
      if (n.kind === 'chip') { seen.add(l.t.id); return; } // suppliers: who they sell to, not every site downstream
      if (!seen.has(l.t.id)) down(l.t.id, seen, buyer);
    });
    return seen;
  }
  function up(id: string, seen = new Set<string>(), via: string[] | null = null): Set<string> {
    seen.add(id); const n = byId[id];
    links.filter((l) => l.t.id === id).forEach((l) => {
      if (n.kind === 'neo' && via && !via.includes(l.s.id)) return;
      if (l.s.kind === 'chip' && seen.size > 1) return; // a site's chain does not imply which chips it uses
      const nv = l.s.kind === 'neo' ? l.forB || [] : via;
      if (!seen.has(l.s.id)) up(l.s.id, seen, nv);
    });
    return seen;
  }
  function highlight(ids: Set<string>, ls: Set<L>) {
    node.attr('opacity', (n) => (ids.has(n.id) ? 1 : 0.16));
    link.attr('stroke-opacity', (l) => (ls.has(l) ? 1 : 0.05)).attr('stroke-width', (l) => (ls.has(l) ? 2.6 : 1.8));
  }
  let active = 'all';
  function applyFilter() {
    if (active === 'all') { node.attr('opacity', 1); link.attr('stroke-opacity', 0.55).attr('stroke-width', 1.8); return; }
    let ids: Set<string>;
    if (active === 'neo') { ids = new Set(); NODES.filter((n) => n.kind === 'neo').forEach((n) => { down(n.id, ids); up(n.id, ids); }); }
    else if (active === 'chips') { ids = new Set(); NODES.filter((n) => n.kind === 'chip').forEach((n) => down(n.id, ids)); }
    else { ids = down(active, new Set(), active); links.forEach((l) => { if (l.t.id === active && l.s.kind === 'chip') ids.add(l.s.id); }); }
    highlight(ids, new Set(links.filter((l) => ids.has(l.s.id) && ids.has(l.t.id))));
  }
  return {
    setFilter: (k: string) => { active = k; applyFilter(); },
    cleanup: () => { svg.selectAll('*').remove(); },
  };
}
