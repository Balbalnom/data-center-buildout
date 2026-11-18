// The three small national charts in section 1 (TWh, share, GW).
// Each draw function returns an update(year) that moves the year cursor.
import * as d3 from 'd3';
import { TWH, TWH_RANGE, SHARE, SHARE_RANGE, GW, type Point } from '@/lib/data';
import { showTip, moveTip, hideTip, html, MONO, type Html } from './tip';

type Svg = d3.Selection<SVGSVGElement, unknown, null, undefined>;
type Scale = d3.ScaleLinear<number, number>;
type Draw = (svg: Svg, x: Scale, y: Scale) => void;

function smallChart(
  el: HTMLElement,
  o: { xDomain: [number, number]; yDomain: [number, number]; yFmt: (d: number) => string; draw: Draw; h?: number; projFrom?: number | null },
) {
  const { xDomain, yDomain, yFmt, draw, h = 150, projFrom = null } = o;
  const W = 360, H = h, m = { t: 10, r: 16, b: 22, l: 38 };
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`);
  const x = d3.scaleLinear().domain(xDomain).range([m.l, W - m.r]);
  const y = d3.scaleLinear().domain(yDomain).nice().range([H - m.b, m.t]);
  svg.append('g').attr('class', 'grid').attr('transform', `translate(${m.l},0)`)
    .call(d3.axisLeft(y).ticks(4).tickSize(-(W - m.l - m.r)).tickFormat(() => ''))
    .call((g) => g.select('.domain').remove());
  const ticks = d3.range(Math.ceil(xDomain[0] / 5) * 5, xDomain[1] + 1, 5).filter((v) => v >= xDomain[0]);
  svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${H - m.b})`)
    .call(d3.axisBottom(x).tickValues(ticks).tickFormat((d) => d3.format('d')(d as number)).tickSizeOuter(0));
  svg.append('g').attr('class', 'axis').attr('transform', `translate(${m.l},0)`)
    .call(d3.axisLeft(y).ticks(4).tickFormat((d) => yFmt(d as number)).tickSize(0))
    .call((g) => g.select('.domain').remove())
    .selectAll('text').attr('dx', '-4');
  if (projFrom !== null) {
    svg.append('rect').attr('x', x(projFrom)).attr('y', m.t).attr('width', x(xDomain[1]) - x(projFrom)).attr('height', H - m.b - m.t)
      .attr('fill', '#9085e9').attr('fill-opacity', 0.06);
    svg.append('text').attr('x', x(projFrom) + 4).attr('y', H - m.b - 6).attr('fill', '#c7b9ef')
      .style('font-family', MONO).attr('font-size', 10.5).text('projection →');
  }
  const cursor = svg.append('line').attr('y1', m.t).attr('y2', H - m.b)
    .attr('stroke', '#eef0f2').attr('stroke-opacity', 0.35).attr('stroke-dasharray', '2 3');
  draw(svg, x, y);
  return (yr: number) => {
    const c = Math.max(xDomain[0], Math.min(xDomain[1], yr));
    cursor.attr('x1', x(c)).attr('x2', x(c)).attr('opacity', yr >= xDomain[0] && yr <= xDomain[1] ? 1 : 0);
  };
}

function dots<T extends Point>(svg: Svg, data: T[], x: Scale, y: Scale, fill: string, tip: (d: T) => Html) {
  svg.append('g').selectAll('circle').data(data).join('circle')
    .attr('cx', (d) => x(d.y)).attr('cy', (d) => y(d.v)).attr('r', 4.5)
    .attr('fill', fill).attr('stroke', '#151a21').attr('stroke-width', 2);
  svg.append('g').selectAll('circle').data(data).join('circle')
    .attr('cx', (d) => x(d.y)).attr('cy', (d) => y(d.v)).attr('r', 12).attr('fill', 'transparent')
    .on('mouseenter', (e: MouseEvent, d) => showTip(tip(d), e)).on('mousemove', moveTip).on('mouseleave', hideTip);
}

const label = (svg: Svg, x: number, y: number, txt: string, fill = '#eef0f2', anchor = 'end') =>
  svg.append('text').attr('x', x).attr('y', y).attr('text-anchor', anchor).attr('fill', fill)
    .attr('font-size', 11.5).style('font-family', MONO).text(txt);

export function drawTwh(el: HTMLElement) {
  return smallChart(el, {
    xDomain: [2014, 2028], yDomain: [0, 600], yFmt: d3.format('d'), projFrom: 2023,
    draw: (svg, x, y) => {
      svg.append('path').datum(TWH).attr('fill', 'none').attr('stroke', '#3987e5').attr('stroke-width', 2)
        .attr('d', d3.line<Point>().x((d) => x(d.y)).y((d) => y(d.v)));
      const last = TWH[TWH.length - 1], R = TWH_RANGE;
      svg.append('path').attr('d', `M${x(last.y)},${y(last.v)}L${x(R.y)},${y(R.hi)}L${x(R.y)},${y(R.lo)}Z`)
        .attr('fill', '#9085e9').attr('fill-opacity', 0.18);
      svg.append('line').attr('x1', x(R.y)).attr('x2', x(R.y)).attr('y1', y(R.lo)).attr('y2', y(R.hi))
        .attr('stroke', '#9085e9').attr('stroke-width', 4).attr('stroke-linecap', 'round');
      label(svg, x(R.y) - 6, y(R.hi) + 4, `${R.y}: ${R.lo}–${R.hi}`, '#c7b9ef');
      label(svg, x(last.y) - 6, y(last.v) - 8, `${last.v} (${last.y})`);
      dots(svg, TWH, x, y, '#3987e5', (d) => html`<b>${d.label ?? d.y}: ${d.approx ? '~' : ''}${d.v} TWh</b><br>Berkeley Lab estimate`);
    },
  });
}

export function drawShare(el: HTMLElement) {
  return smallChart(el, {
    xDomain: [2014, 2035], yDomain: [0, 20], yFmt: (d) => d + '%', projFrom: 2023,
    draw: (svg, x, y) => {
      const line = d3.line<Point>().x((d) => x(d.y)).y((d) => y(d.v));
      const hist = SHARE.filter((d) => d.by === 'LBNL');
      svg.append('path').datum(hist).attr('fill', 'none').attr('stroke', '#3987e5').attr('stroke-width', 2).attr('d', line);
      const fut = SHARE.filter((d) => d.y >= 2023);
      svg.append('path').datum(fut).attr('fill', 'none').attr('stroke', '#c98500').attr('stroke-width', 2)
        .attr('stroke-dasharray', '4 3').attr('d', line);
      const R = SHARE_RANGE;
      svg.append('line').attr('x1', x(R.y)).attr('x2', x(R.y)).attr('y1', y(R.lo)).attr('y2', y(R.hi))
        .attr('stroke', '#9085e9').attr('stroke-width', 4).attr('stroke-linecap', 'round')
        .on('mouseenter', (e: MouseEvent) => showTip(html`<b>${R.y}: ${R.lo}–${R.hi}%</b><br>Berkeley Lab projection range`, e))
        .on('mousemove', moveTip).on('mouseleave', hideTip);
      dots(svg, hist, x, y, '#3987e5', (d) => html`<b>${d.y}: ${d.v}%</b><br>Berkeley Lab estimate`);
      dots(svg, SHARE.filter((d) => d.by === 'BNEF'), x, y, '#c98500',
        (d) => html`<b>${d.y}: ${d.approx ? '~' : ''}${d.v}%</b><br>BloombergNEF ${d.k === 'e' ? 'estimate for today (Jul 2026)' : 'base-case projection'}`);
      const sl = SHARE[SHARE.length - 1];
      label(svg, x(sl.y) - 4, y(sl.v) + 14, `${sl.approx ? '~' : ''}${sl.v}% (${sl.y})`);
      const lg = svg.append('g').attr('transform', `translate(${x(2014) + 4},${y(19)})`).style('font-family', MONO).attr('font-size', 11);
      lg.append('circle').attr('r', 4).attr('fill', '#3987e5');
      lg.append('text').attr('x', 8).attr('y', 3).attr('fill', '#b4bcc6').text('Berkeley Lab');
      lg.append('circle').attr('cx', 100).attr('r', 4).attr('fill', '#c98500');
      lg.append('text').attr('x', 108).attr('y', 3).attr('fill', '#b4bcc6').text('BloombergNEF');
    },
  });
}

export function drawGw(el: HTMLElement) {
  return smallChart(el, {
    xDomain: [2014, 2035], yDomain: [0, 200], yFmt: d3.format('d'), h: 140, projFrom: 2025,
    draw: (svg, x, y) => {
      svg.append('path').datum(GW).attr('fill', '#c98500').attr('fill-opacity', 0.12)
        .attr('d', d3.area<Point>().x((d) => x(d.y)).y0(y(0)).y1((d) => y(d.v)));
      svg.append('path').datum(GW).attr('fill', 'none').attr('stroke', '#c98500').attr('stroke-width', 2)
        .attr('stroke-dasharray', '4 3').attr('d', d3.line<Point>().x((d) => x(d.y)).y((d) => y(d.v)));
      dots(svg, GW, x, y, '#c98500', (d) => html`<b>${d.y}: ${d.v} GW</b><br>BloombergNEF ${d.k === 'm' ? '(installed)' : 'base-case forecast'}`);
      GW.forEach((d) => label(svg, x(d.y) - (d.y === 2035 ? 6 : 0), y(d.v) - 9, `${d.v} GW`, '#eef0f2', d.y === 2035 ? 'end' : 'middle'));
    },
  });
}
