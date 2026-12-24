import { CAPEX } from '@/lib/data';
import { capexPlan } from '@/lib/viz/bars';
import { Cite, Tag, joinNodes } from '@/components/cite';
import { Badge } from '@/components/ui/badge';
import { Card, CardLabel } from '@/components/ui/card';
import { CapexChart } from '@/components/viz/charts';
import { NumbersTable } from '@/components/viz/numbers-table';
import { ChartFrame, Section, SectionHead } from './primitives';

export function Money() {
  return (
    <Section id="money">
      <SectionHead num="02" title="The money behind the map">
        These four companies are among the largest spenders on new data centers. Capital expenditure covers servers, chips, buildings and power gear.
        Amazon&apos;s total also includes warehouses and logistics.
      </SectionHead>
      <div className="grid grid-cols-1 gap-4 min-[961px]:grid-cols-[minmax(0,1.6fr)_minmax(260px,1fr)]">
        <Card>
          <ChartFrame id="chCapex"
            title="Each company plans to spend about 1.4 to 2.2 times as much in 2026 as in 2025"
            sub="Capital expenditure, billions of US dollars. Solid bar: 2025. Outlined bar: the 2026 figure or range each company gave; the dashed part is the range.">
            <CapexChart />
            <NumbersTable cols={['Company', '2025', '2026 plan', 'Note']}
              rows={CAPEX.map((d) => [d.co, d.lab, capexPlan(d.g), <span key="n">{d.note} <Cite ids={d.src} /></span>])} />
            <p className="mb-0 mt-1.5 text-xs text-muted-foreground">
              Sources: {joinNodes(CAPEX.map((d) => <span key={d.co}>{d.co} <Cite ids={d.src} /></span>))}. All figures are calendar years. The companies count leases differently, so compare each with itself rather than with the others.
            </p>
          </ChartFrame>
        </Card>
        <Card id="totals" className="grid content-start gap-2.5">
          <CardLabel>Four-company total (Amazon, Google, Meta, Microsoft)</CardLabel>
          <div className="flex items-baseline justify-between border-b py-2">
            <span>2025 <Tag k="m" /></span><b className="font-display text-2xl tabular-nums">≈$410B</b>
          </div>
          <div className="flex items-baseline justify-between border-b py-2">
            <span>2026 <Badge variant="projection">guidance</Badge></span><b className="font-display text-2xl tabular-nums">$720–740B</b>
          </div>
          <p className="m-0 mt-1 text-[13px] text-ink-2">
            Sums of the company figures in the chart, as of Oct 2026. Microsoft&apos;s 2026 figure leaves out some leases that earlier plans counted.
          </p>
          <CardLabel className="mt-2.5">Scale check</CardLabel>
          <p className="m-0 text-[13px] text-ink-2">
            One 1 GW site draws about as much electricity as a million US homes <Cite ids={['epochblog']} />. Project Rainier alone is
            estimated at about 1 GW of IT power <Cite ids={['epoch_rank']} />.
          </p>
        </Card>
      </div>
    </Section>
  );
}

