// Section 3a: states colored by data center tax policy, with CBRE market circles.
import * as d3 from 'd3';
import { HUBS } from '@/lib/data';
import { CHANGES, PCAT, catOf } from '@/lib/stages';
import { states } from './states';
import { showTip, moveTip, hideTip, html, MONO } from './tip';

export function drawStateMap(el: SVGSVGElement) {
  const svg = d3.select(el).attr('viewBox', '0 0 960 560');
  const fc = states();
  const proj = d3.geoAlbersUsa().fitExtent([[10, 10], [950, 540]], fc);
  const path = d3.geoPath(proj);
  svg.append('g').selectAll('path').data(fc.features).join('path').attr('class', 'st').attr('d', path)
    .attr('fill', (d) => PCAT[catOf(d.properties.code)].fill)
    .on('mouseenter', (e: MouseEvent, d) => {
      const id = d.properties.code, c = catOf(id), ch = CHANGES[id];
      showTip(html`<b>${d.properties.name}</b><br>${PCAT[c].label}${ch ? html`<br>${ch.note}` : ''}${!ch && c === 'incentive' ? html`<br>Sales-tax exemption for data center equipment (NCSL)` : ''}`, e);
    })
    .on('mousemove', moveTip).on('mouseleave', hideTip);
  svg.append('g').selectAll('text').data(fc.features.filter((f) => path.area(f) > 900)).join('text')
    .attr('x', (d) => path.centroid(d)[0]).attr('y', (d) => path.centroid(d)[1] + 4).attr('text-anchor', 'middle')
    .style('font-family', MONO).attr('font-size', 11)
    .attr('fill', (d) => (['paused', 'tax'].includes(catOf(d.properties.code)) ? '#0e1116' : '#b4bcc6'))
    .attr('pointer-events', 'none').text((d) => d.properties.code);
  const g = svg.append('g');
  HUBS.forEach((h) => {
    const p = proj([h.lon, h.lat]); if (!p) return;
    g.append('circle').attr('cx', p[0]).attr('cy', p[1]).attr('r', Math.sqrt(h.mw) / 3.2)
      .attr('fill', '#eef0f2').attr('fill-opacity', 0.18).attr('stroke', '#eef0f2').attr('stroke-width', 1.5)
      .on('mouseenter', (e: MouseEvent) => showTip(html`<b>${h.name}</b><br>${d3.format(',.0f')(h.mw)} MW of data center inventory, end 2025 (CBRE)`, e))
      .on('mousemove', moveTip).on('mouseleave', hideTip);
  });
  return () => { svg.selectAll('*').remove(); };
}

/** Count of states (DC excluded) per policy category, for the legend. */
export function policyCounts() {
  const counts: Record<string, number> = {};
  states().features.filter((f) => f.properties.code !== 'DC').forEach((f) => { const c = catOf(f.properties.code); counts[c] = (counts[c] || 0) + 1; });
  return counts;
}
