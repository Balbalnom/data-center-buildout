// Section 3d: the Prince William Digital Gateway, event by event across the eight gates.
import * as d3 from 'd3';
import { CASE, fmtDate, type CaseEvent } from '@/lib/data';
import { STAGES } from '@/lib/stages';
import { showTip, moveTip, hideTip, html, MONO } from './tip';

export type NumberedEvent = CaseEvent & { date: Date; n: number };

/** Events sorted by date and numbered 1..n (shared by the chart and the list below it). */
export function caseEvents(): NumberedEvent[] {
  return CASE.map((e) => ({ ...e, date: new Date(e.d + 'T00:00:00Z'), n: 0 }))
    .sort((a, b) => +a.date - +b.date)
    .map((e, i) => ({ ...e, n: i + 1 }));
}

export function drawCase(el: SVGSVGElement) {
  const ev = caseEvents().map((e) => ({ ...e, X: 0, Y: 0 }));
  const W = 1200, H = 420, m = { t: 34, r: 30, b: 40, l: 215 }, laneH = (H - m.t - m.b) / 8;
  const svg = d3.select(el);
  const utc = (s: string) => new Date(s + 'T00:00:00Z');
  const x = d3.scaleUtc().domain([utc('2021-01-01'), utc('2026-10-01')]).range([m.l + 30, W - m.r]);
  const ly = (i: number) => m.t + laneH * i + laneH / 2;

  STAGES.forEach((st, i) => {
    svg.append('rect').attr('x', m.l).attr('y', m.t + laneH * i + 2).attr('width', W - m.l - m.r).attr('height', laneH - 4).attr('rx', 4)
      .attr('fill', i % 2 ? '#141920' : '#171d25');
    svg.append('text').attr('x', m.l - 10).attr('y', ly(i) + 4).attr('text-anchor', 'end').attr('fill', '#b4bcc6').attr('font-size', 13).text(`${i + 1}  ${st.t}`);
  });
  d3.utcYear.range(utc('2021-01-01'), utc('2027-01-01')).forEach((y) => {
    svg.append('line').attr('x1', x(y)).attr('x2', x(y)).attr('y1', m.t).attr('y2', H - m.b).attr('stroke', '#26303c');
    svg.append('text').attr('x', x(y) + 4).attr('y', m.t - 10).attr('fill', '#b4bcc6').style('font-family', MONO).attr('font-size', 12).text(y.getUTCFullYear());
  });

  // place each event; nudge same-lane neighbors closer than 24px
  const taken: Record<number, number[]> = {};
  ev.forEach((e) => {
    let X = e.early ? m.l + 12 : x(e.date);
    const row = (taken[e.lane] ||= []);
    while (row.some((v) => Math.abs(v - X) < 24)) X += 24;
    row.push(X); e.X = X; e.Y = ly(e.lane);
  });
  svg.append('path').attr('d', d3.line<(typeof ev)[number]>().x((e) => e.X).y((e) => e.Y)(ev.filter((e) => e.lane > 0)) ?? '')
    .attr('fill', 'none').attr('stroke', '#9ec5f4').attr('stroke-opacity', 0.22).attr('stroke-width', 1.5).attr('stroke-linejoin', 'round');
  svg.append('text').attr('x', m.l + 12).attr('y', H - m.b + 14).attr('text-anchor', 'middle').attr('fill', '#7f8a97')
    .style('font-family', MONO).attr('font-size', 10.5).text('2008');

  const col = { adv: '#3987e5', stop: '#eef0f2', neu: '#151a21' };
  const gs = svg.append('g').selectAll('g').data(ev).join('g').attr('transform', (e) => `translate(${e.X},${e.Y})`)
    .on('mouseenter', (e2: MouseEvent, e) => showTip(html`<b>${e.disp || fmtDate(e.d)}</b> · ${STAGES[e.lane].t}<br>${e.t}`, e2))
    .on('mousemove', moveTip).on('mouseleave', hideTip);
  gs.append('circle').attr('r', 11).attr('fill', (e) => col[e.k]).attr('stroke', (e) => (e.k === 'neu' ? '#b4bcc6' : '#0e1116')).attr('stroke-width', 1.6);
  gs.append('text').attr('y', 4).attr('text-anchor', 'middle').style('font-family', MONO).attr('font-size', 11).attr('font-weight', 600)
    .attr('fill', (e) => (e.k === 'stop' ? '#0e1116' : '#eef0f2')).text((e) => e.n);

  const key = svg.append('g').attr('transform', `translate(${m.l},${H - 8})`).attr('font-size', 12).attr('fill', '#b4bcc6');
  ([['adv', 'Moved the project forward'], ['stop', 'Slowed or stopped it'], ['neu', 'Other step']] as const).forEach(([k, l], i) => {
    const gg = key.append('g').attr('transform', `translate(${i * 215 + 60},0)`);
    gg.append('circle').attr('r', 6).attr('cy', -4).attr('fill', col[k]).attr('stroke', k === 'neu' ? '#b4bcc6' : 'none');
    gg.append('text').attr('x', 12).text(l);
  });
  return () => { svg.selectAll('*').remove(); };
}
