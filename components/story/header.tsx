import { CAPEX } from '@/lib/data';
import { capex, capexTotal2026Label, gw, oppo, share, twh } from '@/lib/facts';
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
        <Kicker>US data centers · 2011 → 2035 · updated Nov 2026</Kicker>
        <h1 className="mb-3 mt-2 text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.05] tracking-[-.01em]">
          America&apos;s data center buildout, from statehouse to server hall
        </h1>
        <Lede>
          How fast US data centers have grown, where the biggest ones are landing, how a county decides whether one gets built,
          and which companies stand behind each site. Every figure links to its source. <Tag k="m" /> marks reported data,{' '}
          <Tag k="e" /> marks a modeled current value, and <Tag k="p" /> marks a forecast.
        </Lede>
        <div id="stats" className="mb-1 mt-[22px] grid grid-cols-1 gap-3 min-[421px]:grid-cols-2 min-[961px]:grid-cols-4">
          <Stat big={`${twh.last.v} TWh`}>
            Used by US data centers in {twh.last.y}, {share.measured.v}% of US electricity <Cite ids={[...twh.last.src, ...share.measured.src].filter((v, i, a) => a.indexOf(v) === i)} />
          </Stat>
          <Stat big={`${gw.first.v} → ${gw.last.v} GW`}>
            Installed capacity, {gw.first.y} to {gw.last.y} (BNEF base case) <Cite ids={[...gw.first.src, ...gw.last.src]} />
          </Stat>
          <Stat big={capexTotal2026Label}>
            What {capex.companies.join(', ').replace(/, ([^,]*)$/, ' and $1')} plan to spend in 2026, sum of company guidance{' '}
            <Cite ids={CAPEX.filter((d) => capex.companies.includes(d.co)).flatMap((d) => d.src)} />
          </Stat>
          <Stat big={`${oppo.first.projects}${oppo.first.at_least ? '+' : ''} projects`}>
            Blocked or delayed by local opposition in {oppo.first.q}, about ${oppo.first.value_b}B <Cite ids={oppo.first.src} />
          </Stat>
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
