import { Cite, Tag } from '@/components/cite';
import { Kicker, Lede, Stat } from './primitives';

const TOC = [
  ['growth', '1 · Growth map'], ['money', '2 · The money'], ['pipeline', '3 · How a county decides'],
  ['stakes', '4 · Costs and benefits'], ['ties', '5 · Who is behind the sites'], ['sources-sec', 'Sources'],
];

export function Header() {
  return (
    <header className="border-b pb-[18px] pt-10">
      <div className="mx-auto max-w-[1240px] px-5">
        <Kicker>US data centers · 2011 → 2035 · updated Dec 2026</Kicker>
        <h1 className="mb-3 mt-2 text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.05] tracking-[-.01em]">
          America&apos;s data center buildout, from statehouse to server hall
        </h1>
        <Lede>
          How fast US data centers have grown, where the biggest ones are landing, how a county decides whether one gets built,
          and which companies stand behind each site. Every figure links to its source. <Tag k="m" /> marks reported data,{' '}
          <Tag k="e" /> marks a modeled current value, and <Tag k="p" /> marks a forecast.
        </Lede>
        <div id="stats" className="mb-1 mt-[22px] grid grid-cols-1 gap-3 min-[421px]:grid-cols-2 min-[961px]:grid-cols-4">
          <Stat big="192 TWh">Used by US data centers in 2024, 4.7% of US electricity <Cite ids={['lbnl_slides']} /></Stat>
          <Stat big="47 → 194 GW">Installed capacity, 2025 to 2035 (BNEF base case) <Cite ids={['bnef47']} /></Stat>
          <Stat big="$720–740B">
            What Amazon, Google, Meta and Microsoft plan to spend in 2026, sum of company guidance{' '}
            <Cite ids={['amzn_q3_2026', 'goog_q3_2026', 'msft_oct_2026', 'meta_q3_2026']} />
          </Stat>
          <Stat big="75 projects">Blocked or delayed by local opposition in Q1 2026, about $130B <Cite ids={['dcw_q1']} /></Stat>
        </div>
        <nav aria-label="Sections" className="mt-[18px] flex flex-wrap gap-2">
          {TOC.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              className="rounded-full border px-3 py-[5px] font-mono text-xs text-ink-2 no-underline hover:border-muted-foreground hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
