'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { format } from 'd3';
import { EVENTS, CO, KIND_LABEL } from '@/lib/data';
import { Cite, Tag } from '@/components/cite';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { YearChart } from '@/components/viz/charts';
import { Map3D, type MapPick } from '@/components/viz/map3d';
import { NumbersTable } from '@/components/viz/numbers-table';
import { ChartFrame, Kicker } from './primitives';

const MIN = 2011, MAX = 2035;

function EventList({ year }: { year: number }) {
  const now = EVENTS.filter((e) => e.year === year);
  const list = 'mt-1.5 grid list-none gap-1.5 p-0 text-[13px] text-ink-2 [&_b]:text-foreground';
  if (year > 2027)
    return (
      <>
        <Kicker>{year} · projection years</Kicker>
        <ul className={list}>
          <li>
            No campuses are plotted after 2027. The charts show the forecasts:{' '}
            <b>{year <= 2030 ? 'about 12% of US electricity by 2030' : 'about 20% of US electricity by 2035'}</b> (BNEF){' '}
            <Cite ids={['blaw', 'bgov12']} />. BNEF estimates that the most data center demand the US grid has connected in one year is 10 GW <Cite ids={['bnef']} />.
          </li>
        </ul>
      </>
    );
  if (!now.length)
    return (
      <>
        <Kicker>{year}</Kicker>
        <ul className={list}>
          <li>
            No flagship campus or contested project is plotted for this year. Data center electricity use was{' '}
            {year < 2014 ? 'not yet in the federal series (it starts in 2014)' : 'growing (see chart)'}.
          </li>
        </ul>
      </>
    );
  return (
    <>
      <Kicker>{year} on the map</Kicker>
      <ul className={list}>
        {now.map((e) => (
          <li key={e.id}>
            <b>{e.name}</b> · {e.place} <Badge variant={e.kind === 'blocked' ? 'default' : 'measured'}>{KIND_LABEL[e.kind]}</Badge>
            <br />
            {e.text} <Cite ids={e.src} />
          </li>
        ))}
      </ul>
    </>
  );
}

function InfoCard({ pick, onClose }: { pick: MapPick; onClose: () => void }) {
  const { ev, hub } = pick;
  return (
    <div role="dialog" aria-live="polite" aria-label="Details"
      className="absolute bottom-3 right-3 w-[300px] max-w-[calc(100%-24px)] rounded-lg border bg-[rgba(21,26,33,.97)] px-3.5 py-3 text-[13px] text-ink-2">
      <button onClick={onClose} aria-label="Close details" className="absolute right-2 top-1.5 cursor-pointer border-0 bg-transparent text-lg text-muted-foreground hover:text-foreground">×</button>
      {ev && (
        <>
          <Kicker>{ev.place} · {ev.year}</Kicker>
          <h3 className="my-1.5 text-[17px] font-bold text-foreground">{ev.name}</h3>
          <p className="m-0">{ev.text} <Cite ids={ev.src} /></p>
          <p className="mb-0 mt-1.5 flex flex-wrap gap-1">
            <Badge>{KIND_LABEL[ev.kind]}</Badge> <Badge>{ev.co === 'Other' ? 'Developer / undisclosed' : ev.co}</Badge>
          </p>
        </>
      )}
      {hub && (
        <>
          <Kicker>CBRE primary market · end 2025</Kicker>
          <h3 className="my-1.5 text-[17px] font-bold text-foreground">{hub.name}</h3>
          <p className="m-0">
            {format(',.1f')(hub.mw)} MW of total inventory.
            {hub.uc ? ` ${format(',.1f')(hub.uc)} MW under construction (${hub.ucNote}).` : ''} <Cite ids={hub.src} />
          </p>
        </>
      )}
    </div>
  );
}

function MapLegend({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const sw = 'size-[11px] flex-none rounded-[2px]';
  return (
    <div className="absolute bottom-3 left-3 grid max-w-[270px] gap-1 rounded-lg border bg-[rgba(14,17,22,.86)] px-[11px] py-[9px] text-xs text-ink-2">
      <button className="cursor-pointer text-left font-mono text-[11px] tracking-[.06em] text-muted-foreground" aria-expanded={open} onClick={() => setOpen(!open)}>
        LEGEND {open ? '▾' : '▸'}
      </button>
      {open && (
        <>
          <div className="flex items-center gap-[7px]"><span className={sw} style={{ background: '#3987e5', borderRadius: '50%' }} />Market tower: total MW, end 2025 (CBRE)</div>
          <div className="flex items-center gap-[7px]"><span className={sw} style={{ border: '1px dashed #9ec5f4' }} />Wireframe: MW under construction</div>
          <div className="flex items-center gap-[7px]"><span className={sw} style={{ background: '#c98500' }} />Pin: campus online (colored by company)</div>
          <div className="flex items-center gap-[7px]"><span className={sw} style={{ border: '2px solid #b4bcc6', borderRadius: '50%' }} />Ring: approved or under construction</div>
          <div className="flex items-center gap-[7px]"><b className="w-[11px] text-center text-[#e9ecef]">✕</b>Stopped: rejected, withdrawn or voided</div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            {['Amazon', 'Microsoft', 'Google', 'Meta', 'Oracle', 'xAI'].map((c) => (
              <span key={c} className="inline-flex items-center gap-1"><span className={sw} style={{ background: CO[c] }} />{c}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const noteFor = (y: number) =>
  y < 2025
    ? 'Market towers appear in 2025, the first year shown with CBRE inventory. Before that, only individual campuses are plotted.'
    : y > 2027
      ? 'Projection years: the map holds at the latest known sites. See the forecasts on the right.'
      : 'Market towers show end-2025 inventory. Campus markers appear in the year they came online or were stopped.';

export function Growth() {
  const [year, setYear] = useState(2026);
  const [playing, setPlaying] = useState(false);
  const [pick, setPick] = useState<MapPick | null>(null);
  const [failed, setFailed] = useState(false);
  const [legendOpen, setLegendOpen] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { if (box.current && box.current.clientWidth < 640) setLegendOpen(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setYear((y) => Math.min(MAX, y + 1)), 900);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => { if (playing && year >= MAX) setPlaying(false); }, [playing, year]);

  const toggle = () => {
    if (playing) return setPlaying(false);
    if (year >= MAX) setYear(MIN);
    setPlaying(true);
  };

  return (
    <div className="grid grid-cols-1 gap-4 min-[961px]:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)]">
      <div ref={box} id="mapbox"
        className="relative h-[480px] self-start overflow-hidden rounded-[10px] border bg-[radial-gradient(ellipse_at_50%_40%,#17202b_0%,#0e1116_70%)] min-[961px]:sticky min-[961px]:top-3 min-[961px]:h-[min(640px,82vh)]">
        {!failed && <Map3D box={box} year={year} onPick={setPick} onFail={() => setFailed(true)} />}
        <div className="pointer-events-none absolute right-3.5 top-2.5 font-display text-[40px] font-extrabold leading-none text-foreground/90 tabular-nums min-[421px]:text-[56px]">
          {year}
          <small className="block text-right font-mono text-[11px] font-normal tracking-[.06em] text-muted-foreground">TIMELINE YEAR</small>
        </div>
        <div className="absolute left-3 top-3 max-w-[330px] rounded-md border bg-[rgba(14,17,22,.86)] px-[9px] py-1.5 text-xs text-ink-2">{noteFor(year)}</div>
        <MapLegend open={legendOpen} setOpen={setLegendOpen} />
        {pick && <InfoCard pick={pick} onClose={() => setPick(null)} />}
        {failed && (
          <div className="absolute inset-0 flex items-center justify-center p-5 text-center text-ink-2">
            The 3D map needs WebGL and could not start in this browser. The charts on the right still work.
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-[10px] border bg-card px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <Button id="play" onClick={toggle} aria-label={playing ? 'Pause timeline' : 'Play timeline'} className="w-[84px]">
            {playing ? (
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1" fill="currentColor" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11a.7.7 0 0 0 1.05.6l9-5.5a.7.7 0 0 0 0-1.2l-9-5.5A.7.7 0 0 0 4 2.5Z" fill="currentColor" /></svg>
            )}
            {playing ? 'Pause' : 'Play'}
          </Button>
          <Kicker className="whitespace-nowrap">Year</Kicker>
          <Slider id="yr" min={MIN} max={MAX} step={1} value={[year]} aria-label="Timeline year"
            onValueChange={(v) => { setPlaying(false); setYear(v[0]); }} />
        </div>

        <ChartFrame id="chTwh"
          title="Electricity use has tripled since 2014, and could more than triple again by 2030"
          sub={<>Terawatt-hours (TWh) per year used by US data centers. Berkeley Lab estimates: the 2024 report through 2023, the 2025 update for 2024 and 2030. <Cite ids={['lbnl_pdf', 'lbnl', 'lbnl_2025']} /></>}>
          <YearChart kind="twh" year={year} />
          <NumbersTable cols={['Year', 'TWh', 'Type', 'Source']} rows={[
            ['2014', '58', <Tag key="t" k="m" />, <Cite key="c" ids={['lbnl']} />],
            ['2014–16', '~60', <Tag key="t" k="m" />, <Cite key="c" ids={['lbnl_pdf']} />],
            ['2018', '76', <Tag key="t" k="m" />, <Cite key="c" ids={['lbnl_pdf']} />],
            ['2023', '176', <Tag key="t" k="m" />, <Cite key="c" ids={['lbnl_pdf']} />],
            ['2024', '192', <Tag key="t" k="m" />, <Cite key="c" ids={['lbnl_slides']} />],
            ['2030', '649 (521–843)', <Tag key="t" k="p" />, <Cite key="c" ids={['lbnl_2025']} />],
          ]} />
        </ChartFrame>

        <ChartFrame id="chShare"
          title="Data centers could use about 1 in 5 kWh of US electricity by 2035"
          sub={<>Share of all US electricity. Blue: Berkeley Lab (estimates through 2024, 2030 range). Amber: BloombergNEF (today and forecasts). <Cite ids={['lbnl_pdf', 'lbnl_2025', 'blaw', 'bgov12']} /></>}>
          <YearChart kind="share" year={year} />
          <NumbersTable cols={['Year', 'Share', 'Type', 'Source']} rows={[
            ['2018', '1.9%', <Tag key="t" k="m" />, <React.Fragment key="c">Berkeley Lab <Cite ids={['lbnl_pdf']} /></React.Fragment>],
            ['2023', '4.4%', <Tag key="t" k="m" />, <React.Fragment key="c">Berkeley Lab <Cite ids={['lbnl_pdf']} /></React.Fragment>],
            ['2024', '4.7%', <Tag key="t" k="m" />, <React.Fragment key="c">Berkeley Lab <Cite ids={['lbnl_slides']} /></React.Fragment>],
            ['2026', '5.9%', <Tag key="t" k="e" />, <React.Fragment key="c">BNEF <Cite ids={['blaw']} /></React.Fragment>],
            ['2030', '11.8% (9.5–15.3%)', <Tag key="t" k="p" />, <React.Fragment key="c">Berkeley Lab <Cite ids={['lbnl_2025']} /></React.Fragment>],
            ['2030', '~12%', <Tag key="t" k="p" />, <React.Fragment key="c">BNEF <Cite ids={['bgov12']} /></React.Fragment>],
            ['2035', '~20%', <Tag key="t" k="p" />, <React.Fragment key="c">BNEF <Cite ids={['blaw']} /></React.Fragment>],
          ]} />
        </ChartFrame>

        <ChartFrame id="chGw"
          title="Installed capacity is forecast to roughly quadruple by 2035"
          sub={<>Gigawatts (GW) of US data centers online, BloombergNEF base case, July 2026. <Cite ids={['bnef', 'bnef47']} /> BNEF&apos;s 2035 figure rose 83%, from 106 GW in its Dec 2025 outlook <Cite ids={['bnef', 'toms']} />.</>}>
          <YearChart kind="gw" year={year} />
          <NumbersTable cols={['Year', 'GW', 'Type', 'Source']} rows={[
            ['2025', '47', <Tag key="t" k="m" />, <Cite key="c" ids={['bnef47']} />],
            ['2030', '118', <Tag key="t" k="p" />, <Cite key="c" ids={['bnef']} />],
            ['2035', '194', <Tag key="t" k="p" />, <Cite key="c" ids={['bnef']} />],
          ]} />
        </ChartFrame>

        <div className="border-t pt-2.5"><EventList year={year} /></div>
      </div>
    </div>
  );
}
