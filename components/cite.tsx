import * as React from 'react';
import { SIDX, sourceById } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

/**
 * Numbered citation links to the source list, e.g. <Cite ids={['lbnl_pdf', 'bnef']} />.
 * scripts/validate.mjs checks that every id here exists in data/sources.json.
 */
export function Cite({ ids }: { ids?: readonly string[] }) {
  if (!ids?.length) return null;
  return (
    <>
      {ids.map((k) => {
        const n = SIDX[k];
        if (!n) throw new Error(`Unknown source id "${k}"`);
        return (
          <a key={k} className="cite" href={`#s-${k}`} title={sourceById[k].title}>
            [{n}]
          </a>
        );
      })}
    </>
  );
}

/** Data-type tag: measured, estimate or projection. */
export function Tag({ k }: { k: 'm' | 'e' | 'p' }) {
  const v = { m: ['measured', 'measured'], e: ['estimate', 'estimate'], p: ['projection', 'projection'] } as const;
  return <Badge variant={v[k][0]}>{v[k][1]}</Badge>;
}

/** Joins items with a separator, for inline lists like "Amazon [1] · Google [2]". */
export function joinNodes(items: React.ReactNode[], sep: React.ReactNode = ' · ') {
  return items.map((it, i) => (
    <React.Fragment key={i}>
      {i > 0 && sep}
      {it}
    </React.Fragment>
  ));
}
