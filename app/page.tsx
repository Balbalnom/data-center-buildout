import { Header } from '@/components/story/header';
import { Growth } from '@/components/story/growth';
import { Money } from '@/components/story/money';
import { Pipeline } from '@/components/story/pipeline';
import { Stakes } from '@/components/story/stakes';
import { Ties } from '@/components/story/ties';
import { Sources } from '@/components/story/sources';
import { Section, SectionHead } from '@/components/story/primitives';

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] px-5">
        <Section id="growth">
          <SectionHead num="01" title="The growth map">
            Drag the timeline or press Play. Towers are the six biggest metro markets by end-2025 inventory. Markers are flagship
            campuses (by first year online) and contested projects (by the year they were stopped). Drag the map to rotate it, scroll
            to zoom, hover over a marker to see its name, and click it for details.
          </SectionHead>
          <Growth />
        </Section>
        <Money />
        <Pipeline />
        <Stakes />
        <Ties />
        <Sources />
      </main>
      <footer className="pb-[50px] pt-7 text-xs text-muted-foreground">
        <div className="mx-auto max-w-[1240px] px-5">
          Built with Next.js, shadcn/ui, D3 and three.js. Map geometry: US states from us-atlas (Census Bureau cartographic boundaries),
          projected with d3.geoAlbersUsa.
        </div>
      </footer>
    </>
  );
}
