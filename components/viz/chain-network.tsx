'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { CO, NEO_C, CHIP_C, NODES } from '@/lib/data';
import { drawChains, BUYERS } from '@/lib/viz/chains';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

const FILTERS: [string, string, string | null][] = [
  ['all', 'All companies', null],
  ...BUYERS.map((b) => [b.id, b.label, CO[b.id]] as [string, string, string])
    .sort((a, b) => NODES.findIndex((n) => n.id === a[0]) - NODES.findIndex((n) => n.id === b[0])),
  ['neo', 'Neoclouds', NEO_C],
  ['chips', 'Chipmakers', CHIP_C],
];

/** Section 5: filter chips plus the layered chain diagram. */
export function ChainNetwork() {
  const svg = useRef<SVGSVGElement>(null);
  const api = useRef<ReturnType<typeof drawChains> | null>(null);
  const [active, setActive] = useState('all');
  useEffect(() => {
    if (!svg.current) return;
    const a = drawChains(svg.current);
    api.current = a;
    return () => { a.cleanup(); api.current = null; };
  }, []);
  useEffect(() => { api.current?.setFilter(active); }, [active]);
  return (
    <>
      <ToggleGroup id="netChips" type="single" value={active} onValueChange={(v) => setActive(v || 'all')}
        aria-label="Filter by company" className="mb-2.5">
        {FILTERS.map(([k, l, c]) => (
          <ToggleGroupItem key={k} value={k}>
            {c && <i className="inline-block size-[9px] rounded-full" style={{ background: c }} />}
            {l}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="relative overflow-x-auto rounded-[10px] border bg-card px-2 pb-1.5 pt-2.5">
        <svg ref={svg} id="net" className="block h-auto w-full min-w-[1020px]" role="img"
          aria-label="Chains linking chipmakers, companies, neoclouds, developers and LLCs, and sites" />
      </div>
    </>
  );
}
