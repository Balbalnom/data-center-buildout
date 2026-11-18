'use client';

// React wrappers for the D3 drawing modules in lib/viz. Each draws once on
// mount into its own element and clears it on unmount.
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { drawTwh, drawShare, drawGw } from '@/lib/viz/small-charts';
import { drawCapex, drawPjm, drawLoudoun, drawNeo } from '@/lib/viz/bars';
import { drawStateMap } from '@/lib/viz/state-map';
import { drawCase } from '@/lib/viz/case';

function useDraw<E extends Element, T>(draw: (el: E) => T, dispose?: (h: T) => void) {
  const ref = useRef<E>(null);
  const handle = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const h = draw(el);
    handle.current = h;
    return () => {
      dispose?.(h);
      handle.current = null;
      el.replaceChildren();
    };
    // draw functions are module-level and stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, handle };
}

/** Small national chart with a year cursor that follows the timeline. */
export function YearChart({ kind, year }: { kind: 'twh' | 'share' | 'gw'; year: number }) {
  const draw = kind === 'twh' ? drawTwh : kind === 'share' ? drawShare : drawGw;
  const { ref, handle } = useDraw<HTMLDivElement, (y: number) => void>(draw);
  useEffect(() => { handle.current?.(year); }, [year, handle]);
  return <div ref={ref} />;
}

const simple = (draw: (el: HTMLDivElement) => void) =>
  function Chart() {
    const { ref } = useDraw<HTMLDivElement, void>(draw);
    return <div ref={ref} />;
  };

export const CapexChart = simple(drawCapex);
export const PjmChart = simple(drawPjm);
export const LoudounChart = simple(drawLoudoun);
export const NeoChart = simple(drawNeo);

export function StateMap() {
  const { ref } = useDraw<SVGSVGElement, () => void>(drawStateMap, (c) => c());
  return <svg ref={ref} id="stateMap" className="block h-auto w-full" role="img" aria-label="Map of US states by data center tax policy" />;
}

export function CaseChart() {
  const { ref } = useDraw<SVGSVGElement, () => void>(drawCase, (c) => c());
  return (
    <svg ref={ref} id="caseSvg" viewBox="0 0 1200 420" className="block h-auto w-full min-w-[960px]" role="img"
      aria-label="Timeline of the Prince William Digital Gateway across approval stages" />
  );
}
