import * as React from 'react';
import { fmtDate } from '@/lib/data';
import { CHANGES, PCAT, STAGES } from '@/lib/stages';
import { policyCounts } from '@/lib/viz/state-map';
import { caseEvents } from '@/lib/viz/case';
import { Cite } from '@/components/cite';
import { Card, CardLabel } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CaseChart, StateMap } from '@/components/viz/charts';
import { PipelineGates } from './pipeline-gates';
import { Lede, Section, SectionHead, Stat, SubHead } from './primitives';

function StateLegend() {
  const counts = policyCounts();
  return (
    <div id="stateLegend" className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1.5 text-[12.5px] text-ink-2">
      {Object.entries(PCAT).map(([k, v]) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <span className="size-[11px] flex-none rounded-[2px] border border-[#3a4350]" style={{ background: v.fill }} />
          {v.label} ({counts[k] || 0}{k === 'none' ? ' + DC' : ''})
        </span>
      ))}
      <span className="inline-flex items-center gap-1.5">
        <span className="size-[11px] flex-none rounded-full border-[1.5px] border-foreground bg-[rgba(238,240,242,.18)]" />
        Circle: data center market, sized by MW <Cite ids={['cbre_nova']} />
      </span>
    </div>
  );
}

const STACK: [string, string, React.ReactNode][] = [
  ['Federal government', 'President, federal agencies', <>Executive Order 14318 (Jul 23, 2025) directs agencies to speed up federal permits for data centers and to offer federal land <Cite ids={['eo14318']} />. The next day the Department of Energy picked four federal sites for data center development, including Idaho National Laboratory and Oak Ridge <Cite ids={['sheppard_eo']} />. A permitting law signed on Dec 3, 2026 will require new data centers to have plans to pay for the extra electricity demand they cause or build their own power <Cite ids={['ap_permitting']} />.</>],
  ['Federal grid regulator', 'FERC', <>On Dec 18, 2025, FERC ordered PJM to write clear rules for data centers built next to power plants (&ldquo;co-location&rdquo;), including new transmission service options <Cite ids={['ferc_kl', 'tdworld']} />. On Oct 9, 2026 it rejected most of PJM&apos;s plan for connecting large power users <Cite ids={['ud_ferc_oct']} />.</>],
  ['Regional grid operator', 'PJM (13 states + DC)', <>PJM&apos;s capacity auction sets what generators are paid to be available. Prices have hit a cap, first agreed with Pennsylvania&apos;s governor, in four straight auctions, for 2026/27 through 2029/30 <Cite ids={['pjm_2930_pr', 'spg_pjm']} />. The Dec 2026 auction still fell 16,313 MW short of PJM&apos;s reliability requirement <Cite ids={['pjm_2930_pr']} />. See the costs chart in section 4.</>],
  ['State utility regulator', 'e.g. Virginia SCC, Texas PUC', <>On Nov 25, 2025, Virginia&apos;s regulator created a new rate class (GS-5) for customers of 25 MW or more, starting Jan 1, 2027, with collateral and minimum-charge rules meant to keep grid costs from shifting to households <Cite ids={['scc_order', 'icn_scc']} />. In July 2026 it also ordered Dominion to charge some grid connection costs directly to the large users that cause them <Cite ids={['ud_scc_t1', 'dcd_t1']} />. On Dec 17, 2026, Texas adopted a rule making large users pay transmission charges on at least 85% of contracted peak demand for 15 years or more <Cite ids={['ud_texas']} />.</>],
  ['State legislature and governor', 'Tax and siting law', <>Incentives, pauses, taxes and moratoriums: see the state map above <Cite ids={['ncsl']} />.</>],
  ['County or city', 'Board, planning commission, staff', <>Zoning, special use permits, hearings and local tax deals: the eight gates below.</>],
];

const CMP: [string, React.ReactNode, React.ReactNode][] = [
  ['Site', <>Indiana Enterprise Center, an industrial park next to a planned GM–Samsung battery plant <Cite ids={['ipb_rainier']} />.</>, <>Land planned for agriculture (one house per 10 acres) beside Manassas National Battlefield Park <Cite ids={['dcist23']} />.</>],
  ['How it was filed', <>Land bought through Razor5 LLC; county officials kept the company&apos;s identity confidential until the governor named Amazon in Apr 2024 <Cite ids={['dcd_rainier', 'wvpe_feb24', 'ipb_rainier']} />.</>, <>Developers QTS and Compass, through a public plan amendment (2021–22) and three rezonings <Cite ids={['pwc_page']} />.</>],
  ['State role', <>Indiana&apos;s data center sales-tax exemption covers equipment and electricity <Cite ids={['iib_rainier']} />.</>, <>Virginia&apos;s equipment sales-tax exemption, in place since 2008 <Cite ids={['kiplinger_va']} />.</>],
  ['Local decision', <>County redevelopment commission, commissioners and council approved a 10-year, 50% property tax abatement on 870 acres in Aug 2024 <Cite ids={['iib_rainier']} />.</>, <>Board approved the rezonings 4–3 in Dec 2023, against staff and Planning Commission recommendations <Cite ids={['wtop23']} />.</>],
  ['Challenge', <>None that stopped the campus was found in the sources reviewed.</>, <>Two lawsuits; the rezonings were voided for improper public notice <Cite ids={['vlw']} />.</>],
  ['Timeline', <>County talks began in spring 2023 <Cite ids={['ipb_rainier']} />; the campus was activated in Oct 2025 <Cite ids={['dcmag_rainier']} />.</>, <>Plan amendment started Jul 2021; project ended Jul 2026 without being built <Cite ids={['pwc_res', 'wtop_qts']} />.</>],
  ['Afterward', <>In Dec 2025 the county council denied a rezoning for a different data center near New Carlisle <Cite ids={['wvpe_dec25']} />.</>, <>The 2022 plan amendment for the corridor remains in place <Cite ids={['pwc_page']} />.</>],
];

export function Pipeline() {
  const ev = caseEvents();
  return (
    <Section id="pipeline">
      <SectionHead num="03" title="How a data center gets approved: policy to parcel">
        Three views of the same process. First, the state rules that set incentives and limits. Next, the eight gates most projects
        pass through; click a stage to see who decides and a documented case. Last, one real project followed from its first filing
        to its end in court.
      </SectionHead>

      <SubHead num="3a">The state layer: who offers incentives, and what changed in 2026</SubHead>
      <div className="grid grid-cols-1 gap-4 min-[961px]:grid-cols-[minmax(0,1.7fr)_minmax(260px,1fr)]">
        <Card><StateMap /><StateLegend /></Card>
        <Card id="policyList">
          <CardLabel>What the map shows</CardLabel>
          <p className="mb-2.5 mt-0 text-sm text-ink-2">
            38 states give data centers a dedicated tax break, almost always a sales-tax exemption on servers and equipment{' '}
            <Cite ids={['ncsl', 'ncsl_table']} />. In 2026 several states began to pull back:
          </p>
          <ul className="m-0 grid gap-2 pl-[18px] text-sm text-ink-2">
            {Object.entries(CHANGES).map(([k, v]) => (
              <li key={k}><b className="text-foreground">{k}</b> · {v.note} <Cite ids={v.src} /></li>
            ))}
          </ul>
          <p className="mb-0 mt-2.5 text-[12.5px] text-muted-foreground">
            States without a dedicated incentive include four with no state sales tax (AK, DE, NH, OR) <Cite ids={['ncsl_table']} />.
            Colors show each state&apos;s most recent statewide change; Virginia also still offers its incentive. New York ended its state sales tax break for data centers of 20 MW or more in Dec 2026 <Cite ids={['ny_law']} />.
          </p>
        </Card>
      </div>

      <SubHead num="3b">Above the county: who else sets the rules</SubHead>
      <div id="stack" className="grid gap-2">
        {STACK.map(([n, w, t]) => (
          <div key={n} className="grid grid-cols-1 items-start gap-4 rounded-lg border border-l-4 border-l-primary bg-card px-4 py-3 min-[961px]:grid-cols-[200px_minmax(0,1fr)]">
            <div>
              <div className="font-display text-[15px] font-bold">{n}</div>
              <div className="text-[12.5px] text-muted-foreground">{w}</div>
            </div>
            <p className="m-0 text-sm text-ink-2">{t}</p>
          </div>
        ))}
      </div>

      <SubHead num="3c">The eight gates a project passes through</SubHead>
      <PipelineGates />
      <div id="oppo" className="mt-3.5 grid grid-cols-1 gap-3 min-[421px]:grid-cols-2 min-[961px]:grid-cols-4">
        <Stat big="75 · $130B">Projects blocked or delayed in Q1 2026, a record quarter <Cite ids={['dcw_q1']} /></Stat>
        <Stat big="45 · $68B">Projects blocked or delayed in Q2 2026 <Cite ids={['dcw_q2']} /></Stat>
        <Stat big="843 groups">Local opposition groups in 49 states (all but Hawaii), Sep 2026 <Cite ids={['dcw_q2']} /></Stat>
        <Stat big="15 states">Considered data center moratoriums or bans in 2026 <Cite ids={['ncsl2']} /></Stat>
      </div>

      <SubHead num="3d">One project, start to finish: the Prince William Digital Gateway</SubHead>
      <Lede className="mb-3">
        A 2,100-acre campus planned next to Manassas National Battlefield, by developers QTS and Compass. Each numbered dot is a dated
        event, placed in the gate where it happened. The faint line follows the project through the local gates over time: it reached
        approval in December 2023, then the courts unwound it. Virginia&apos;s state-level steps sit in row 1.
      </Lede>
      <div className="overflow-x-auto rounded-[10px] border bg-card"><CaseChart /></div>
      <ol id="caseList" className="mb-0 mt-3.5 pl-6 text-[13.5px] text-ink-2 min-[961px]:columns-2 min-[961px]:gap-7">
        {ev.map((e) => (
          <li key={e.n} value={e.n} className="mb-[7px] break-inside-avoid">
            <b className="font-mono text-[12.5px] font-medium text-foreground">{e.disp || fmtDate(e.d)}</b> · <i>{STAGES[e.lane].t}</i>. {e.t} <Cite ids={e.src} />
          </li>
        ))}
      </ol>

      <SubHead num="3e">A project that got built: Project Rainier, side by side with the Digital Gateway</SubHead>
      <Card>
        <Table id="cmpTable" className="min-w-[720px] text-sm">
          <TableHeader>
            <TableRow>
              <TableHead className="px-3 py-2 text-[11.5px] tracking-[.04em]" />
              <TableHead className="px-3 py-2 text-[11.5px] tracking-[.04em]">PROJECT RAINIER · NEW CARLISLE, IN · BUILT</TableHead>
              <TableHead className="px-3 py-2 text-[11.5px] tracking-[.04em]">PW DIGITAL GATEWAY · PRINCE WILLIAM, VA · STOPPED</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CMP.map(([k, a, b]) => (
              <TableRow key={k}>
                <TableCell className="w-[170px] px-3 py-[9px] font-semibold text-foreground">{k}</TableCell>
                <TableCell className="px-3 py-[9px]">{a}</TableCell>
                <TableCell className="px-3 py-[9px]">{b}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </Section>
  );
}
