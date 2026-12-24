'use client';

import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { STAGES } from '@/lib/stages';
import { drawPipeline } from '@/lib/viz/pipeline';
import { Cite } from '@/components/cite';
import { Badge } from '@/components/ui/badge';
import { Card, CardLabel, CardTitle } from '@/components/ui/card';

// Documented cases for each of the eight stages, in order.
const FACTS: React.ReactNode[][] = [
  [
    <>38 states give data centers dedicated tax incentives. NCSL counts more than 4,000 US data centers, nearly 1,000 of them in Virginia <Cite ids={['ncsl']} />. In 2026, at least 13 states considered rolling incentives back and 15 looked at moratoriums or bans <Cite ids={['ncsl2']} />.</>,
    <>Arizona stopped accepting new sales-tax exemption applications from Jul 1, 2026 to Jun 30, 2029, and Illinois and Ohio paused new incentives <Cite ids={['multistate', 'tr_tax']} />. North Carolina repealed its sales-tax exemption on data center electricity <Cite ids={['spg']} />.</>,
    <>Virginia kept its equipment exemption but added a 1.1¢/kWh tax on data center electricity, capped at $600M a year <Cite ids={['vamercury']} />. New York&apos;s Executive Order 62 (Jul 14, 2026) paused state environmental permits for new data centers of 50 MW or more for up to a year <Cite ids={['utilitydive_ny']} />. In Dec 2026 the governor signed a law that ends state sales tax breaks for data centers of 20 MW or more <Cite ids={['ny_law']} />.</>,
  ],
  [
    <>One Georgia development authority said about 75% of the companies it works with require NDAs during site selection <Cite ids={['effingham']} />.</>,
    <>In Rosemount, MN, Meta worked through a front company called Jimnist LLC <Cite ids={['govtech']} />. Google&apos;s West Memphis, AR campus was filed under Groot LLC and Spark Innovations, which share officers. Google confirmed it in Sept 2025. An LLC registered by the same person, Deep Meadow Ventures, filed Google&apos;s Indianapolis rezoning <Cite ids={['kcur', 'dailymemphian']} />.</>,
  ],
  [
    <>BNEF estimates that the most data center demand the US grid has connected in one year is 10 GW <Cite ids={['bnef']} />.</>,
    <>Stream Data Centers dropped Marion County, SC&apos;s $2.4B Project Liberty in Jun 2026 after the electric cooperative said it couldn&apos;t secure the power <Cite ids={['spectrum_sc', 'scnow']} />.</>,
    <>Crusoe&apos;s new 900 MW campus for Microsoft in Abilene, TX includes its own on-site power plant <Cite ids={['crusoe']} />.</>,
  ],
  [
    <>Albemarle County, VA allows data centers up to 40,000 sq ft by right in industrial zones. Anything larger needs a discretionary special use permit <Cite ids={['albemarle']} />.</>,
    <>In Effingham County, GA the site had been zoned industrial since 2006, so OpenAI&apos;s project needed no rezoning <Cite ids={['effingham']} />.</>,
  ],
  [
    <>In North Carolina, a special use permit is decided in a quasi-judicial hearing where the applicant must meet specific standards <Cite ids={['ktslaw']} />.</>,
    <>Prince William County&apos;s Digital Gateway rezonings passed 4–3 after a 27-hour hearing <Cite ids={['potomac']} />.</>,
  ],
  [
    <>Tucson&apos;s council voted 7–0 to stop the AWS-linked Project Blue <Cite ids={['tucson2', 'tucson']} />. The developer then moved ahead on land in Pima County <Cite ids={['beale_nov25']} />.</>,
    <>Marion County, SC approved Project Liberty on Jan 22, 2026 after signing an NDA. The agenda listed only the code name <Cite ids={['capb', 'spectrum_sc']} />.</>,
    <>Platte County, WY approved a rezoning on the condition that any development gets a special-use permit <Cite ids={['platte']} />.</>,
  ],
  [
    <>In Effingham County, about 6 million sq ft of warehouses at the same industrial hub needed no county approval beyond site plan review <Cite ids={['effingham']} />.</>,
  ],
  [
    <>The Digital Gateway rezonings were voided &ldquo;from the outset&rdquo; because hearings were not properly advertised. The Court of Appeals agreed on Mar 31, 2026, and the project ended in July 2026 <Cite ids={['vlw', 'wtop_qts']} />.</>,
    <>North Carolina law authorizes temporary moratoria on non-residential development approvals <Cite ids={['ktslaw']} />. Twiggs County, GA residents sued over a rezoning they said was rushed <Cite ids={['twiggs']} />.</>,
  ],
];

/** Section 3c: click a gate to see who decides and a documented case. */
export function PipelineGates() {
  const svg = useRef<SVGSVGElement>(null);
  const [sel, setSel] = useState(1);
  useEffect(() => {
    if (!svg.current) return;
    const p = drawPipeline(svg.current, setSel);
    p.select(1);
    return p.cleanup;
  }, []);
  const d = STAGES[sel];
  return (
    <>
      <div className="overflow-x-auto rounded-[10px] border bg-card">
        <svg ref={svg} id="pipe" viewBox="0 0 1200 336" className="block h-auto w-full min-w-[960px]" role="img" aria-label="Eight-stage approval pipeline" />
      </div>
      <div id="stageDetail" className="mt-3.5 grid grid-cols-1 gap-4 min-[961px]:grid-cols-2" aria-live="polite">
        <Card>
          <CardLabel>Stage {sel + 1} of 8 · decided by {d.who}</CardLabel>
          <CardTitle>{d.t}</CardTitle>
          <p className="mb-2 mt-0 text-sm text-ink-2">{d.what}</p>
          <Badge variant={d.vk === 0 ? 'estimate' : 'measured'}>{d.vis}</Badge>
        </Card>
        <Card>
          <CardLabel>Documented cases</CardLabel>
          <ul className="m-0 grid gap-1.5 pl-[18px] text-sm text-ink-2">
            {FACTS[sel].map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </Card>
      </div>
    </>
  );
}
