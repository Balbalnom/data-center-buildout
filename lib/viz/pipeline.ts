// Section 3c: the eight-gate pipeline with exits and flowing particles.
import * as d3 from 'd3';
import { STAGES, EXITS } from '@/lib/stages';

type Exit = (typeof EXITS)[number];

/** Draws into the #pipe svg. Returns select(i) and a cleanup. */
export function drawPipeline(el: SVGSVGElement, onSelect: (i: number) => void) {
  const svg = d3.select(el);
  const W = 1200, x0 = 40, gap = (W - 80) / STAGES.length, bw = gap - 14, by = 74, bh = 112, ex = 85;
  const lane = by + bh + 22;
  const mono = (s: d3.Selection<SVGTextElement, unknown, null, undefined>) => s.style('font-family', 'var(--ff-mono)');

  svg.append('line').attr('x1', 20).attr('x2', W - 20).attr('y1', lane).attr('y2', lane)
    .attr('stroke', '#26303c').attr('stroke-width', 16).attr('stroke-linecap', 'round');
  mono(svg.append('text').attr('x', W - 24).attr('y', lane + 4).attr('text-anchor', 'end').attr('fill', '#b4bcc6').attr('font-size', 10).text('BUILT ▸'));
  mono(svg.append('text').attr('x', x0).attr('y', 20).attr('fill', '#7f8a97').attr('font-size', 11).text('POLICY'));
  mono(svg.append('text').attr('x', W - x0).attr('y', 20).attr('text-anchor', 'end').attr('fill', '#7f8a97').attr('font-size', 11).text('PARCEL → BUILT CAPACITY (section 1)'));
  mono(svg.append('text').attr('x', W / 2).attr('y', 20).attr('text-anchor', 'middle').attr('fill', '#7f8a97').attr('font-size', 11).text('STATE  ·  COMPANY & UTILITY  ·  COUNTY  ·  COURTS'));

  EXITS.forEach((e) => {
    const cx = x0 + gap * e.at + bw / 2, ox = cx + e.dir * ex;
    svg.append('path').attr('d', `M${cx},${lane} C${cx},${lane + 35} ${ox},${lane + 30} ${ox},${lane + 70}`)
      .attr('fill', 'none').attr('stroke', '#3a4350').attr('stroke-width', 8).attr('stroke-linecap', 'round');
    svg.append('line').attr('x1', cx).attr('x2', cx).attr('y1', by + bh).attr('y2', lane)
      .attr('stroke', '#3a4350').attr('stroke-width', 1.5).attr('stroke-dasharray', '2 3');
    svg.append('text').attr('class', 'exit-label').attr('x', ox).attr('y', lane + 90).attr('text-anchor', 'middle')
      .attr('font-weight', 600).attr('fill', '#eef0f2').text('✕ ' + e.label);
    svg.append('text').attr('class', 'exit-label').attr('x', ox).attr('y', lane + 106).attr('text-anchor', 'middle').text(e.ex);
  });

  const nodes = svg.selectAll<SVGGElement, (typeof STAGES)[number]>('.stage-node').data(STAGES).join('g')
    .attr('class', 'stage-node').attr('tabindex', 0).attr('role', 'button')
    .attr('aria-label', (d) => 'Stage: ' + d.t).attr('transform', (_d, i) => `translate(${x0 + gap * i},${by})`);
  nodes.append('rect').attr('width', bw).attr('height', bh).attr('rx', 8);
  nodes.append('text').attr('class', 'n').attr('x', 10).attr('y', 18).text((_d, i) => '0' + (i + 1));
  const wrap = (s: string, max: number) => {
    const out: string[] = []; let line = '';
    s.split(' ').forEach((w) => { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; });
    out.push(line.trim()); return out;
  };
  nodes.each(function (d) {
    const g = d3.select(this);
    wrap(d.t, 14).forEach((l, j) => g.append('text').attr('x', 10).attr('y', 38 + j * 16).text(l));
    wrap(d.who, 20).slice(0, 2).forEach((l, j) => g.append('text').attr('class', 'who').attr('x', 10).attr('y', bh - 24 + j * 13).text(l));
  });

  const visColor = ['#7f8a97', '#b4bcc6', '#eef0f2'];
  const vis = svg.append('g').attr('class', 'vis');
  vis.append('text').attr('x', x0).attr('y', by - 34).attr('fill', '#7f8a97').text('WHEN THE PUBLIC CAN SEE EACH STAGE ↓');
  STAGES.forEach((d, i) => {
    vis.append('rect').attr('x', x0 + gap * i).attr('y', by - 8).attr('width', bw).attr('height', 4).attr('rx', 2)
      .attr('fill', visColor[d.vk]).attr('opacity', d.vk === 0 ? 0.35 : d.vk === 1 ? 0.6 : 0.9);
    vis.append('text').attr('x', x0 + gap * i + bw).attr('y', by - 14).attr('text-anchor', 'end')
      .attr('fill', d.vk === 0 ? '#e2c27a' : '#b4bcc6').text(d.vis);
  });

  // particles: most reach "built", about a third leave through an exit
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  type P = { t: number; exit: Exit | null };
  const N = 26;
  const parts: P[] = d3.range(N).map((i) => ({ t: i / N, exit: Math.random() < 0.35 ? EXITS[i % EXITS.length] : null }));
  const circles = svg.append('g').selectAll('circle').data(parts).join('circle')
    .attr('r', 4.5).attr('fill', '#3987e5').attr('stroke', '#151a21').attr('stroke-width', 1.5);
  const pos = (p: P): [number, number, boolean] => {
    const xx = 20 + (W - 40) * p.t;
    if (p.exit) {
      const cx = x0 + gap * p.exit.at + bw / 2;
      if (xx > cx) { const k = Math.min(1, (xx - cx) / 90); return [cx + p.exit.dir * ex * k, lane + 70 * k, k >= 1]; }
    }
    return [xx, lane, false];
  };
  const draw = () => circles.each(function (p) {
    const [xx, yy, done] = pos(p);
    d3.select(this).attr('cx', xx).attr('cy', yy).attr('fill', p.exit && yy > lane + 2 ? '#7f8a97' : '#3987e5').attr('opacity', done ? 0 : 1);
  });
  draw();
  const timer = reduce ? null : d3.timer(() => {
    parts.forEach((p) => { p.t += 0.0011; if (p.t > 1) { p.t = 0; p.exit = Math.random() < 0.35 ? EXITS[Math.floor(Math.random() * EXITS.length)] : null; } });
    draw();
  });

  const select = (i: number) => { nodes.classed('on', (_d, j) => j === i); onSelect(i); };
  nodes.on('click', (_e, d) => select(STAGES.indexOf(d)))
    .on('keydown', (e: KeyboardEvent, d) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(STAGES.indexOf(d)); } });

  return { select, cleanup: () => { timer?.stop(); svg.selectAll('*').remove(); } };
}
