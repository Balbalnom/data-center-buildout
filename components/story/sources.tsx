import { CORRECTIONS, fmtDate, METRICS, SOURCES, type SourceType } from '@/lib/data';
import { Cite } from '@/components/cite';
import { Badge } from '@/components/ui/badge';
import { Section, SectionHead } from './primitives';

const STYPE: Record<SourceType, string> = {
  official: 'Official', research: 'Research', industry: 'Industry data', news: 'News', trade: 'Trade press', legal: 'Legal analysis',
};
const VARIANT = { official: 'official', research: 'research', industry: 'industry', legal: 'legal', news: 'default', trade: 'default' } as const;

export function Sources() {
  return (
    <Section id="sources-sec">
      <SectionHead num="S" title="Sources and method">
        Only published figures are plotted. No values are interpolated between source years. Lines between points simply connect
        published values.
      </SectionHead>
      <div className="max-w-[80ch] text-sm text-ink-2 [&_b]:text-foreground [&_p]:mb-3.5">
        <p><b>Mixing sources.</b> Berkeley Lab (LBNL) wrote the federal estimate of data center electricity use, mandated by the Energy Act of 2020. BloombergNEF (BNEF) is a commercial forecaster. Their methods differ, so the share chart marks each point by source. Market inventory comes from CBRE&apos;s H2 2025 report. Campus power figures come from Epoch AI&apos;s satellite- and permit-based database. Opposition counts come from Data Center Watch (a 10a Labs project), and its &ldquo;disrupted&rdquo; counts include both blocked and delayed projects.</p>
        <p><b>Source types.</b> Each source is labeled. <b>Official</b> means a government agency, a government lab, or the company&apos;s own release or filing. <b>Research</b> means an independent or nonpartisan research organization: BloombergNEF, Epoch AI, NCSL, S&amp;P Global or Data Center Watch. Berkeley Lab is a Department of Energy lab, so it is labeled Official. <b>Industry data</b> means CBRE&apos;s market reports. <b>News</b> and <b>Trade press</b> mean established news outlets and industry publications. Company spending figures come from earnings releases and calls, as reported by those outlets. Blog and aggregator sources used in earlier drafts have been replaced.</p>
        <p><b>Not shown.</b> Hillsboro and New York Tri-State are primary CBRE markets, but they are omitted because their end-2025 inventory was not in the sources used here.</p>
      </div>
      <h3 className="mb-2 mt-6 text-[17px] font-bold">Corrections</h3>
      <p className="mb-3 mt-0 max-w-[80ch] text-sm text-ink-2">Every correction to a published figure or claim, newest first.</p>
      <ul id="corrections" className="mb-6 grid max-w-[80ch] list-none gap-2 p-0 text-[13px] text-ink-2">
        {CORRECTIONS.map((c, i) => (
          <li key={i} className="grid grid-cols-[96px_minmax(0,1fr)] gap-3">
            <span className="font-mono text-[12px] text-foreground">{fmtDate(c.date)}</span>
            <span>{c.what} <Cite ids={c.src} /></span>
          </li>
        ))}
      </ul>
      <h3 className="mb-2 mt-6 text-[17px] font-bold">Definitions</h3>
      <p className="mb-3 mt-0 max-w-[80ch] text-sm text-ink-2">
        What each chart measures. Figures with different definitions are never combined in one series.
      </p>
      <dl id="definitions" className="mb-6 grid max-w-[1000px] grid-cols-1 gap-x-6 gap-y-3 text-[13px] min-[961px]:grid-cols-2">
        {Object.entries(METRICS).map(([id, m]) => (
          <div key={id} className="border-l-2 pl-3">
            <dt className="font-semibold text-foreground">{m.label} <span className="font-mono text-[11px] font-normal text-muted-foreground">· {m.unit}</span></dt>
            <dd className="m-0 text-ink-2">{m.definition}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mb-2 mt-6 text-[17px] font-bold">Sources</h3>
      <ol id="sources" className="sources pl-[22px] text-[13px] text-ink-2 min-[961px]:columns-2 min-[961px]:gap-8">
        {SOURCES.map((s) => (
          <li key={s.id} id={`s-${s.id}`} className="mb-1.5 break-inside-avoid scroll-mt-4">
            <Badge variant={VARIANT[s.type]} className="mr-0.5 px-[5px] text-[10px]">{STYPE[s.type]}</Badge>{' '}
            <a href={s.url} rel="noopener noreferrer" target="_blank">{s.title}</a>
            {s.relay && (
              <Badge variant="relay" className="ml-1" title={`This outlet is repeating ${s.original || 'another outlet'}; the original was not available to link.`}>
                secondhand, via {s.original || 'another outlet'}
              </Badge>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
