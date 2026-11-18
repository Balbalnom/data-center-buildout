'use client';

import * as React from 'react';
import { useEffect, useRef } from 'react';
import type { Hub, MapEvent } from '@/lib/data';

export type MapPick = { ev?: MapEvent; hub?: Hub };
type Api = { setYear: (y: number) => void; dispose: () => void };

/** The three.js scene. three is loaded only in the browser, on demand. */
export function Map3D({ box, year, onPick, onFail }: {
  box: React.RefObject<HTMLDivElement | null>; year: number; onPick: (p: MapPick) => void; onFail: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const yearRef = useRef(year);
  const pickRef = useRef(onPick);
  const failRef = useRef(onFail);
  yearRef.current = year;
  pickRef.current = onPick;
  failRef.current = onFail;

  useEffect(() => {
    let cancelled = false;
    let made: Api | null = null;
    import('@/lib/viz/map3d')
      .then(({ createMap3D }) => {
        if (cancelled || !box.current || !host.current) return;
        const r = createMap3D(box.current, host.current, (p: MapPick) => pickRef.current(p));
        if (!r.ok) return failRef.current();
        made = r as Api;
        api.current = made;
        made.setYear(yearRef.current);
      })
      .catch(() => failRef.current());
    return () => {
      cancelled = true;
      made?.dispose();
      api.current = null;
    };
  }, [box]);

  useEffect(() => { api.current?.setYear(year); }, [year]);

  return <div ref={host} id="map3d" className="map-stage absolute inset-0" aria-label="3D map of US data center markets and campuses" />;
}
