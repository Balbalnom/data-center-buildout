// US state outlines from us-atlas (Census cartographic boundaries, ISC license),
// keyed by postal code. Replaces the Datamaps geometry the static page used.
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import us from 'us-atlas/states-10m.json';

const FIPS: Record<string, string> = {
  '01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY',
};

export interface StateProps { name: string; code: string }

let cache: FeatureCollection<Geometry, StateProps> | null = null;

/** The 50 states + DC (territories dropped), each with properties.code = postal code. */
export function states(): FeatureCollection<Geometry, StateProps> {
  if (cache) return cache;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const topo = us as any;
  const fc = feature(topo, topo.objects.states) as unknown as FeatureCollection<Geometry, { name: string }>;
  cache = {
    type: 'FeatureCollection',
    features: fc.features
      .filter((f) => FIPS[String(f.id)])
      .map((f) => ({ ...f, id: FIPS[String(f.id)], properties: { name: f.properties.name, code: FIPS[String(f.id)] } })),
  };
  return cache;
}
