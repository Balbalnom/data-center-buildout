import type * as React from 'react';
import { PJM } from '@/lib/data';
import { Cite } from '@/components/cite';
import { Card } from '@/components/ui/card';
import { LoudounChart, PjmChart } from '@/components/viz/charts';
import { NumbersTable } from '@/components/viz/numbers-table';
import { ChartFrame, Fact, FactList, Section, SectionHead } from './primitives';

function SideHead({ children }: { children: React.ReactNode }) {
  return <div className="border-b-2 pb-1.5 font-display text-[17px] font-bold">{children}</div>;
}

export function Stakes() {
  return (
    <Section id="stakes">
      <SectionHead num="04" title="What's at stake: costs and benefits">
        Why communities fight these projects, and why many still say yes. Each side is shown with the figures its own sources give.
        Projections are labeled as projections.
      </SectionHead>
      <div className="grid grid-cols-1 gap-4 min-[961px]:grid-cols-2">
        <div className="grid content-start gap-3">
          <SideHead>What residents and opponents point to</SideHead>
          <Card>
            <ChartFrame id="chPjm"
              title="Grid capacity costs in the 13-state PJM region jumped from $2.2B to $14.7B in one auction, and have stayed near $16B since"
              sub="Total capacity cost by delivery year, billions of dollars (PJM). Small figures under each year are the clearing price per MW-day. These costs feed into electric bills, but the total is not what customers will finally pay. Orange is the part the grid's independent market monitor attributes to data centers; it has not published one for 2029/30.">
              <PjmChart />
              <p className="mb-0 mt-1 text-xs text-muted-foreground">
                <Cite ids={['pjm_mrc', 'pjm_2829', 'pjm_2930']} /> The data center share fell from 63% of the cost in 2025/26 to 38% in 2028/29 <Cite ids={['imm_2526', 'imm_2829']} />. For 2027/28, about $6.2B of the $6.5B came from forecast growth in data center load, at both new and existing sites <Cite ids={['imm_2728']} />.
              </p>
              <NumbersTable cols={['Delivery year', 'Price ($/MW-day)', 'Total cost', 'Source']}
                rows={PJM.map((d) => [d.yr, d.p.toFixed(2), `$${d.c}B${d.dc ? ` (data centers $${d.dc}B)` : ''}`,
                  <Cite key="c" ids={d.src} />])} />
            </ChartFrame>
          </Card>
          <Card id="costCards">
            <FactList>
              <Fact big="~5,100 MW" kind="Power demand">Of the 5,250 MW increase in PJM&apos;s forecast peak for 2027/28, PJM said roughly 5,100 MW was tied directly to data centers <Cite ids={['mychesco']} />.</Fact>
              <Fact big="~$40/mo" kind="Bills, projection">Virginia&apos;s legislative auditor estimated that unconstrained data center demand could add nearly $40 a month to Virginians&apos; electricity bills by 2040 <Cite ids={['whro', 'jlarc']} />.</Fact>
              <Fact big="17B gal" kind="Water, direct">US data centers used about 17 billion gallons of water for cooling in 2023 and about 211 billion more indirectly through power generation. Direct use could double or quadruple by 2028 (Berkeley Lab) <Cite ids={['conv_water', 'lbnl_pdf']} />. One Google campus in Council Bluffs, IA used 1 billion gallons in 2024 <Cite ids={['gijn_water']} />.</Fact>
              <Fact big="1 in 3" kind="Noise & proximity">About one-third of Virginia&apos;s data centers are near residential areas, and noise is among the hardest impacts to resolve (JLARC) <Cite ids={['jlarc', 'whro']} />.</Fact>
              <Fact big="15 turbines" kind="Air">xAI ran more than 30 temporary gas turbines in South Memphis under a 364-day exemption before Shelby County issued a permit for 15 permanent turbines on Jul 2, 2025, after more than 1,000 public comments. The local air board upheld the permit 6–1 in Dec 2025 <Cite ids={['tc_xai', 'ee_xai', 'tsd_xai']} />.</Fact>
              <Fact big="2,100 acres" kind="Land & history">The Digital Gateway would have covered rural land beside Manassas National Battlefield Park (section 3d) <Cite ids={['vlw']} />.</Fact>
            </FactList>
          </Card>
        </div>
        <div className="grid content-start gap-3">
          <SideHead>What supporters and host governments point to</SideHead>
          <Card>
            <ChartFrame id="chLoudoun"
              title="In Loudoun County, VA, data centers fund about 40% of the county budget"
              sub="Share of the county's total budget from data center real and personal property taxes.">
              <LoudounChart />
              <p className="mb-0 mt-0.5 text-xs text-muted-foreground">Source: Loudoun County <Cite ids={['loudoun']} />.</p>
            </ChartFrame>
          </Card>
          <Card id="benefitCards">
            <FactList>
              <Fact big="$9.1B" kind="State GDP, per year">In Virginia, data centers support about 74,000 jobs, $5.5 billion in labor income and $9.1 billion in GDP a year. Most of it comes from construction, not ongoing operations (JLARC) <Cite ids={['jlarc']} />.</Fact>
              <Fact big="~50" kind="Jobs per site">A typical finished data center employs about 50 people, and roughly four-fifths of the 74,000 jobs are temporary construction work. The permanent jobs tend to pay well <Cite ids={['gmu', 'jlarc']} />.</Fact>
              <Fact big="$26 : $1" kind="Local return">Loudoun officials say the county receives about $26 in tax revenue for every $1 it spends providing services to data centers <Cite ids={['centersq']} />.</Fact>
              <Fact big="Paid today" kind="Who pays for the grid">JLARC&apos;s independent study found Virginia&apos;s current rates assign costs appropriately, including to data centers. It warned that future growth could raise costs for other customers unless new costs are assigned to the industry <Cite ids={['jlarc_rd', 'gmu']} />.</Fact>
              <Fact big="85%" kind="Rule change">Virginia&apos;s new GS-5 rate class requires large users to pay transmission charges based on at least 85% of their peak demand, even if their use falls, to protect other customers <Cite ids={['scc_order']} />.</Fact>
              <Fact big="0.3%" kind="Water, in context">Direct data center water use is about 0.3% of the US public water supply nationally, though local strain can be much higher <Cite ids={['ieee_water']} />.</Fact>
            </FactList>
          </Card>
        </div>
      </div>
    </Section>
  );
}
