import { CHIP_C, NEO_C } from '@/lib/data';
import { LTYPE } from '@/lib/viz/chains';
import { Cite } from '@/components/cite';
import { Card, CardLabel } from '@/components/ui/card';
import { NeoChart } from '@/components/viz/charts';
import { ChainNetwork } from '@/components/viz/chain-network';
import { NumbersTable } from '@/components/viz/numbers-table';
import { ChartFrame, Fact, FactList, Lede, Section, SectionHead, SubHead } from './primitives';

function NetLegend() {
  const row = 'flex items-center gap-[7px]';
  return (
    <div id="netLegend" className="mx-0.5 mt-2.5 flex flex-wrap gap-x-[18px] gap-y-2 text-[12.5px] text-ink-2">
      {Object.values(LTYPE).map((t) => (
        <div key={t.label} className={row}>
          <svg width="30" height="10" aria-hidden="true">
            <line x1="0" y1="5" x2="30" y2="5" stroke={t.chip ? CHIP_C : '#b4bcc6'} strokeWidth="2" strokeDasharray={t.dash ?? undefined} />
          </svg>
          {t.label}
        </div>
      ))}
      <div className={row}><svg width="22" height="14" aria-hidden="true"><rect x="1" y="1" width="20" height="12" rx="3" fill="#2b2414" stroke={CHIP_C} strokeWidth="1.5" /></svg>Chipmaker</div>
      <div className={row}><svg width="22" height="14" aria-hidden="true"><rect x="1" y="1" width="20" height="12" rx="3" fill="#12313a" stroke={NEO_C} strokeWidth="1.5" /></svg>Neocloud</div>
      <div className={row}><svg width="22" height="14" aria-hidden="true"><rect x="1" y="1" width="20" height="12" rx="3" fill="#1b222b" stroke="#7f8a97" strokeDasharray="3 3" /></svg>LLC or NDA layer</div>
      <div className={row}><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="#eef0f2" /></svg>Online</div>
      <div className={row}><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="#b4bcc6" strokeWidth="1.8" /></svg>Building</div>
      <div className={row}><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="#7f8a97" strokeWidth="1.8" strokeDasharray="2 2" /></svg>Approved or in process</div>
      <div className={row}><svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="#b4bcc6" strokeWidth="1.5" /><path d="M4,4L10,10M10,4L4,10" stroke="#eef0f2" strokeWidth="1.6" /></svg>Stopped</div>
    </div>
  );
}

export function Ties() {
  return (
    <Section id="ties">
      <SectionHead num="05" title="Who is behind each site">
        The company on the county&apos;s agenda is often not the company that will use the site. Read each chain left to right: who
        makes the chips, who pays for or uses the computing, who rents it out, who builds the site or holds the land, and where it
        lands. Pick a company to follow only its chains. Hover over a box for details, and click a line to jump to its source.
      </SectionHead>
      <ChainNetwork />
      <NetLegend />
      <Card className="mt-3.5">
        <CardLabel>What the chains show</CardLabel>
        <ul id="netFacts" className="m-0 grid gap-1.5 pl-[18px] text-sm text-ink-2 [&_b]:text-foreground">
          <li><b>Ownership and use are often split.</b> Anthropic runs on Amazon&apos;s Project Rainier and since May 2026 has leased all of xAI&apos;s Colossus 1. Epoch AI also lists it as a user of Colossus 2 <Cite ids={['epoch', 'toms_col', 'epoch_col2']} />. At Abilene, Oracle owns the chips at OpenAI&apos;s Stargate site, Crusoe built it, and Crusoe is now building a separate 900 MW campus next door for Microsoft <Cite ids={['epoch_abilene', 'crusoe', 'reg']} />.</li>
          <li><b>Some chains are three companies long.</b> At Helios in Dickens County, TX, Galaxy Digital owns the site and CoreWeave leases it. CoreWeave&apos;s customers include Meta, Microsoft and OpenAI, but which customer&apos;s work runs at Helios has not been disclosed, so the chart stops those chains at the neocloud. Press reports do tie one other CoreWeave site, in Dalton, GA, to Meta <Cite ids={['cw_dalton']} /> <Cite ids={['block_helios', 'cw_meta', 'reg_cw_s1', 'cw_oai']} />.</li>
          <li><b>Chipmakers are also investors.</b> Nvidia put $30B into OpenAI&apos;s Feb 2026 funding round, committed up to $10B to Anthropic and bought about $10B more at its Nov 2026 IPO, and bought $2B of CoreWeave stock on top of a $6.3B commitment to buy CoreWeave capacity <Cite ids={['tc_oai_round', 'engadget_oai', 'ms_anth', 'nv_anth_ipo', 'aa_nvcw', 'nv_cw_pr']} />. AMD&apos;s deals with OpenAI and Meta each come with a warrant for up to 160M AMD shares <Cite ids={['amd_oai', 'amd_meta']} />. Which chips go into which site is mostly not disclosed, so the chart links chipmakers to companies, not to sites.</li>
          <li><b>The company name is often hidden until late.</b> Meta used Jimnist LLC in Minnesota. Google used Groot LLC and Spark Innovations in Arkansas, and Deep Meadow Ventures in Indianapolis <Cite ids={['govtech', 'kcur']} />.</li>
          <li><b>Developers carry the local fight.</b> QTS and Compass were the applicants on the voided Prince William Digital Gateway <Cite ids={['wtop', 'wtop_qts']} />. Stream Data Centers developed Marion County&apos;s Project Liberty <Cite ids={['spectrum_sc']} />.</li>
        </ul>
      </Card>

      <SubHead num="5b">Neoclouds: the rental layer between big tech and the site</SubHead>
      <Lede className="mb-3">
        A neocloud is a company that rents out AI computing (GPU servers) instead of selling general cloud services. Big tech companies
        sign multi-year contracts with them for capacity they have not built themselves. The neoclouds, in turn, mostly lease their
        buildings from data center landlords, several of them former crypto miners. That adds one or two more companies between the end
        user and the county.
      </Lede>
      <div className="grid grid-cols-1 items-start gap-4 min-[861px]:grid-cols-2">
        <Card>
          <ChartFrame id="chNeo"
            title="Seven customer relationships with four neoclouds are worth up to about $202B"
            sub={<>Contract value by buyer and neocloud, billions of dollars. Light segments are options the buyer may or may not use. Not all of this is in the US: Microsoft&apos;s Nscale agreements included a project near London, worth $3.2B, that was terminated. Nscale&apos;s Anthropic deal was not yet financed when it filed to go public. CoreWeave also serves Anthropic, for an undisclosed amount. <Cite ids={['cw_meta', 'tnw_cw', 'nebius', 'cw_oai', 'reg_nebius', 'nscale_ipo', 'nscale_msft', 'iren_msft', 'cw_anth']} /></>}>
            <NeoChart />
            <NumbersTable cols={['Buyer → neocloud', 'Contract value', 'Terms', 'Source']} rows={[
              ['Meta → CoreWeave', '~$35.2B', '$14.2B (Sep 2025) + ~$21B through Dec 2032 (Apr 2026)', <Cite key="c" ids={['cw_meta', 'tnw_cw']} />],
              ['Meta → Nebius', 'up to $27B', '$12B dedicated + up to $15B, five years from early 2027', <Cite key="c" ids={['nebius', 'nebius_meta']} />],
              ['OpenAI → CoreWeave', 'up to ~$22.4B', 'Three contracts, Mar–Sep 2025; expanded in 2026 without a new total', <Cite key="c" ids={['cw_oai']} />],
              ['Microsoft → Nebius', '$17.4B (up to $19.4B)', 'Through 2031, Vineland, NJ', <Cite key="c" ids={['reg_nebius']} />],
              ['Anthropic → Nscale', '$44.6B', 'Signed Aug 2026, West Virginia; not yet financed', <Cite key="c" ids={['nscale_ipo']} />],
              ['Microsoft → Nscale', 'up to $43.8B', 'Several agreements through 2033; a $3.2B part near London was terminated', <Cite key="c" ids={['nscale_ipo']} />],
              ['Microsoft → IREN', '~$9.7B', 'Five years, Childress, TX', <Cite key="c" ids={['iren_msft']} />],
            ]} />
          </ChartFrame>
        </Card>
        <Card id="neoCards">
          <FactList>
            <Fact big="1.7 GW" kind="CoreWeave, live today">Active power across CoreWeave&apos;s data centers at Sep 30, 2026, double its footprint at the start of the year <Cite ids={['cw_q3']} />.</Fact>
            <Fact big="4.6 GW" kind="CoreWeave, contracted">Power CoreWeave has contracted for. Over 1.3 GW of it is outside the US <Cite ids={['cw_q3', 'cw_call']} />.</Fact>
            <Fact big="$132.5B" kind="Signed, not yet delivered">CoreWeave&apos;s revenue backlog at Sep 30, 2026 <Cite ids={['cw_q3']} />.</Fact>
            <Fact big="Leased" kind="Who owns the buildings">CoreWeave has 15-year leases on all 800 MW of approved power at Galaxy&apos;s Helios campus, a former bitcoin mine. It also leases 400 MW at Applied Digital&apos;s campus in Ellendale, ND, where 250 MW was running in Oct 2026 <Cite ids={['block_helios', 'apld_250', 'apld_150', 'apld_oct26']} />.</Fact>
            <Fact big="H1 2027" kind="Same power problem">Part of Nebius&apos;s Microsoft capacity in New Jersey slipped into the first half of 2027 while its landlord, DataOne, switches from temporary generators to Bloom Energy fuel cells <Cite ids={['nebius_q3', 'blockspace_nb']} />.</Fact>
          </FactList>
        </Card>
      </div>
    </Section>
  );
}
