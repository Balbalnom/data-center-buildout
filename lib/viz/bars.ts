// Bar charts: capex (section 2), PJM and Loudoun (section 4), neocloud contracts (section 5b).
import * as d3 from 'd3';
import { CAPEX, PJM, CO } from '@/lib/data';
import { showTip, moveTip, hideTip, html, MONO, SANS } from './tip';

export const capexPlan = (g: [number, number]) => (g[0] === g[1] ? `~$${g[0]}` : `$${g[0]}–${g[1]}`) + 'B';

export function drawCapex(el: HTMLElement) {
  const W = 720, H = 290, m = { t: 10, r: 70, b: 28, l: 90 };
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`)
    .attr('role', 'img').attr('aria-label', 'Bar chart of 2025 and planned 2026 capital spending by company');
  const x = d3.scaleLinear().domain([0, 240]).range([m.l, W - m.r]);
  const y = d3.scaleBand().domain(CAPEX.map((d) => d.co)).range([m.t, H - m.b]).padding(0.28);
  svg.append('g').attr('class', 'grid').attr('transform', `translate(0,${H - m.b})`)
    .call(d3.axisBottom(x).ticks(5).tickSize(-(H - m.t - m.b)).tickFormat(() => ''))
    .call((g) => g.select('.domain').remove());
  svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${H - m.b})`)
    .call(d3.axisBottom(x).ticks(5).tickFormat((d) => `$${d}B`).tickSizeOuter(0));
  svg.append('g').attr('class', 'axis').attr('transform', `translate(${m.l},0)`)
    .call(d3.axisLeft(y).tickSize(0)).call((g) => g.select('.domain').remove())
    .selectAll('text').attr('font-size', 12).attr('fill', '#eef0f2').style('font-family', SANS).attr('dx', '-6');
  const bh = y.bandwidth() / 2 - 2;
  CAPEX.forEach((d) => {
    const g = svg.append('g'), Y = y(d.co)!, c = CO[d.co];
    g.append('rect').attr('x', x(0)).attr('y', Y).attr('width', x(d.a) - x(0)).attr('height', bh).attr('rx', 3).attr('fill', c);
    g.append('text').attr('x', x(d.a) + 6).attr('y', Y + bh / 2 + 4).attr('fill', '#eef0f2').style('font-family', MONO).attr('font-size', 11).text(`${d.lab} · 2025`);
    const y2 = Y + bh + 4;
    g.append('rect').attr('x', x(0)).attr('y', y2).attr('width', x(d.g[0]) - x(0)).attr('height', bh).attr('rx', 3)
      .attr('fill', c).attr('fill-opacity', 0.22).attr('stroke', c).attr('stroke-width', 1.5);
    if (d.g[1] > d.g[0]) g.append('rect').attr('x', x(d.g[0])).attr('y', y2).attr('width', x(d.g[1]) - x(d.g[0])).attr('height', bh)
      .attr('fill', 'none').attr('stroke', c).attr('stroke-dasharray', '3 2');
    g.append('text').attr('x', x(d.g[1]) + 6).attr('y', y2 + bh / 2 + 4).attr('fill', '#b4bcc6').style('font-family', MONO).attr('font-size', 11)
      .text(`${capexPlan(d.g)} · 2026`);
    g.append('rect').attr('x', m.l).attr('y', Y - 4).attr('width', W - m.l).attr('height', y.bandwidth() + 8).attr('fill', 'transparent')
      .on('mouseenter', (e: MouseEvent) => showTip(html`<b>${d.co}</b><br>2025: ${d.lab}<br>${d.note}`, e))
      .on('mousemove', moveTip).on('mouseleave', hideTip);
  });
}

export function drawPjm(el: HTMLElement) {
  const W = 560, H = 268, m = { t: 40, r: 12, b: 44, l: 40 };
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`)
    .attr('role', 'img').attr('aria-label', 'Bar chart of PJM capacity costs by delivery year');
  const x = d3.scaleBand().domain(PJM.map((d) => d.yr)).range([m.l, W - m.r]).padding(0.28);
  const y = d3.scaleLinear().domain([0, 18]).range([H - m.b, m.t]);
  svg.append('g').attr('class', 'grid').attr('transform', `translate(${m.l},0)`)
    .call(d3.axisLeft(y).ticks(4).tickSize(-(W - m.l - m.r)).tickFormat(() => ''))
    .call((g) => g.select('.domain').remove());
  svg.append('g').attr('class', 'axis').attr('transform', `translate(${m.l},0)`)
    .call(d3.axisLeft(y).ticks(4).tickFormat((d) => `$${d}B`).tickSize(0))
    .call((g) => g.select('.domain').remove()).selectAll('text').attr('dx', '-4');
  svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${H - m.b})`)
    .call(d3.axisBottom(x).tickSize(0)).call((g) => g.select('.domain').remove()).selectAll('text').attr('dy', '1em');
  PJM.forEach((d) => {
    const X = x(d.yr)!, bw = x.bandwidth();
    const rest = d.dc ? d.c - d.dc : d.c;
    svg.append('rect').attr('x', X).attr('y', y(rest)).attr('width', bw).attr('height', y(0) - y(rest)).attr('rx', 2).attr('fill', '#3987e5');
    if (d.dc) svg.append('rect').attr('x', X).attr('y', y(d.c)).attr('width', bw).attr('height', y(rest) - y(d.c) - 2).attr('rx', 2).attr('fill', '#d95926');
    svg.append('text').attr('x', X + bw / 2).attr('y', y(d.c) - 6).attr('text-anchor', 'middle').attr('fill', '#eef0f2')
      .style('font-family', MONO).attr('font-size', 11.5).text(`$${d.c}B`);
    svg.append('text').attr('x', X + bw / 2).attr('y', H - m.b + 30).attr('text-anchor', 'middle').attr('fill', '#7f8a97')
      .style('font-family', MONO).attr('font-size', 10).text(`$${d.p.toFixed(0)}`);
    svg.append('rect').attr('x', X - 4).attr('y', m.t).attr('width', bw + 8).attr('height', H - m.b - m.t).attr('fill', 'transparent')
      .on('mouseenter', (e: MouseEvent) => showTip(html`<b>${d.yr} delivery year</b><br>Clearing price $${d.p}/MW-day<br>Total cost $${d.c}B${d.dc ? html`<br>Data center load: $${d.dc}B (market monitor)` : ''}`, e))
      .on('mousemove', moveTip).on('mouseleave', hideTip);
  });
  const lg = svg.append('g').attr('transform', `translate(${m.l + 4},14)`).attr('font-size', 12).attr('fill', '#b4bcc6');
  lg.append('rect').attr('width', 10).attr('height', 10).attr('y', -9).attr('fill', '#3987e5');
  lg.append('text').attr('x', 15).text('Other, or not split');
  lg.append('rect').attr('x', 150).attr('width', 10).attr('height', 10).attr('y', -9).attr('fill', '#d95926');
  lg.append('text').attr('x', 165).text('Part attributed to data centers (market monitor)');
}

export const LOUDOUN = [
  { y: 'FY2026', v: 39, amt: '$1.2B', k: 'm' },
  { y: 'FY2027', v: 40, amt: '$1.3B', k: 'p' },
] as const;

export function drawLoudoun(el: HTMLElement) {
  const W = 560, H = 110, l = 70;
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`)
    .attr('role', 'img').attr('aria-label', 'Share of Loudoun County budget from data center taxes');
  const x = d3.scaleLinear().domain([0, 100]).range([l, W - 10]);
  LOUDOUN.forEach((r, i) => {
    const Y = 14 + i * 44;
    svg.append('text').attr('x', l - 10).attr('y', Y + 17).attr('text-anchor', 'end').attr('fill', '#eef0f2').style('font-family', MONO).attr('font-size', 12).text(r.y);
    svg.append('rect').attr('x', x(0)).attr('y', Y).attr('width', x(100) - x(0)).attr('height', 26).attr('rx', 3).attr('fill', '#232a33');
    svg.append('rect').attr('x', x(0)).attr('y', Y).attr('width', x(r.v) - x(0)).attr('height', 26).attr('rx', 3)
      .attr('fill', '#0ca30c').attr('fill-opacity', r.k === 'p' ? 0.55 : 1);
    svg.append('text').attr('x', x(r.v) + 8).attr('y', Y + 17).attr('fill', '#eef0f2').style('font-family', MONO).attr('font-size', 12)
      .text(`${r.v}% · ${r.amt}${r.k === 'p' ? ' (projected)' : ''}`);
  });
}

export const NEO_DEALS = [
  { buyer: 'Meta', neo: 'CoreWeave', base: 35.2, opt: 0, note: 'about $35.2B: $14.2B + ~$21B' },
  { buyer: 'Meta', neo: 'Nebius', base: 12, opt: 15, note: '$12B + up to $15B' },
  { buyer: 'OpenAI', neo: 'CoreWeave', base: 22.4, opt: 0, note: 'up to ~$22.4B' },
  { buyer: 'Microsoft', neo: 'Nebius', base: 17.4, opt: 2, note: '$17.4B, up to $19.4B' },
  { buyer: 'Anthropic', neo: 'Nscale', base: 44.6, opt: 0, note: '$44.6B, not yet financed' },
  { buyer: 'Microsoft', neo: 'Nscale', base: 43.8, opt: 0, note: 'about $43.8B' },
  { buyer: 'Microsoft', neo: 'IREN', base: 9.7, opt: 0, note: 'about $9.7B' },
];

export function drawNeo(el: HTMLElement) {
  const D = NEO_DEALS;
  const W = 520, rowH = 38, m = { t: 6, r: 150, b: 26, l: 150 }, H = m.t + D.length * rowH + m.b;
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`)
    .attr('role', 'img').attr('aria-label', 'Bar chart of AI and big tech contracts with four neoclouds');
  const x = d3.scaleLinear().domain([0, 50]).range([m.l, W - m.r]);
  svg.append('g').attr('transform', `translate(0,${H - m.b})`)
    .call(d3.axisBottom(x).ticks(4).tickFormat((v) => `$${v}B`).tickSize(-(H - m.t - m.b)))
    .call((g) => {
      g.select('.domain').remove();
      g.selectAll('line').attr('stroke', '#26303c');
      g.selectAll('text').attr('fill', '#7f8a97').attr('font-size', 11).style('font-family', MONO);
    });
  D.forEach((d, i) => {
    const y = m.t + i * rowH + 7, h = rowH - 14, c = CO[d.buyer];
    svg.append('text').attr('x', m.l - 10).attr('y', y + h / 2 + 4).attr('text-anchor', 'end').attr('font-size', 13).attr('fill', '#eef0f2').text(`${d.buyer} → ${d.neo}`);
    svg.append('rect').attr('x', x(0)).attr('y', y).attr('width', x(d.base) - x(0)).attr('height', h).attr('rx', 3).attr('fill', c);
    if (d.opt) svg.append('rect').attr('x', x(d.base) + 2).attr('y', y).attr('width', x(d.base + d.opt) - x(d.base) - 2).attr('height', h)
      .attr('rx', 3).attr('fill', c).attr('fill-opacity', 0.35);
    svg.append('text').attr('x', x(d.base + d.opt) + 8).attr('y', y + h / 2 + 4).attr('font-size', 12).attr('fill', '#b4bcc6').text(d.note);
    svg.append('rect').attr('x', 0).attr('y', y - 4).attr('width', W).attr('height', h + 8).attr('fill', 'transparent')
      .on('mouseenter', (e: MouseEvent) => showTip(html`<b>${d.buyer} → ${d.neo}</b><br>${d.note}`, e))
      .on('mousemove', moveTip).on('mouseleave', hideTip);
  });
}
