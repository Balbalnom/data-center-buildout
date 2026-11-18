import { CAPEX } from '@/lib/data';
import { capex, capexTotal2025Label, capexTotal2026Label } from '@/lib/facts';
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
        Most new capacity is paid for by four companies. Capital expenditure covers servers, chips, buildings and power gear.
        Amazon&apos;s total also includes warehouses and logistics.
      </SectionHead>
      <div className="grid grid-cols-1 gap-4 min-[961px]:grid-cols-[minmax(0,1.6fr)_minmax(260px,1fr)]">
        <Card>
          <ChartFrame id="chCapex"
            title={`Each company plans to spend ${capex.multipleRange[0]} to ${capex.multipleRange[1]} times more in 2026 than in 2025`}
            sub="Capital expenditure, billions of US dollars. Solid bar: 2025. Outlined bar: the 2026 figure or range each company gave; the dashed part is the range.">
            <CapexChart />
            <NumbersTable cols={['Company', '2025', '2026 plan', 'Note']}
              rows={CAPEX.map((d) => [d.co, d.lab, capexPlan(d.g), <span key="n">{d.note} <Cite ids={d.src} /></span>])} />
            <p className="mb-0 mt-1.5 text-xs text-muted-foreground">
              Sources: {joinNodes(CAPEX.map((d) => <span key={d.co}>{d.co} <Cite ids={d.src} /></span>))}. All figures are calendar years.
            </p>
          </ChartFrame>
        </Card>
        <Card id="totals" className="grid content-start gap-2.5">
          <CardLabel>{['One', 'Two', 'Three', 'Four', 'Five', 'Six'][capex.companies.length - 1]}-company total ({capex.companies.join(', ')})</CardLabel>
          <div className="flex items-baseline justify-between border-b py-2">
            <span>2025 <Tag k="m" /></span><b className="font-display text-2xl tabular-nums">{capexTotal2025Label}</b>
          </div>
          <div className="flex items-baseline justify-between border-b py-2">
            <span>2026 <Badge variant="projection">guidance</Badge></span><b className="font-display text-2xl tabular-nums">{capexTotal2026Label}</b>
          </div>
          <p className="m-0 mt-1 text-[13px] text-ink-2">
            Computed from the company figures in the chart. Microsoft&apos;s 2025 figure is implied from its own statement.
          </p>
          <CardLabel className="mt-2.5">Scale check</CardLabel>
          <p className="m-0 text-[13px] text-ink-2">
            One 1 GW site draws about as much electricity as a million US homes <Cite ids={['epochblog']} />. Project Rainier alone is
            estimated at about 0.9 GW <Cite ids={['epoch']} />.
          </p>
        </Card>
      </div>
    </Section>
  );
}

