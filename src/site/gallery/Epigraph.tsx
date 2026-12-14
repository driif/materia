import { Epigraph } from '../../lib/components/Epigraph/Epigraph';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'epigraph',
  title: 'Epigraph',
  group: 'Lettering',
  order: 2,
  blurb: 'A quotation cut deep, with light standing in its quotation mark; a carved initial opens longer passages.',
};

export function Demo() {
  return (
    <div className="demo-stack">
      <Epigraph author="Cut into the Kessel meteorite" source="Hall of Falls">
        Every stone remembers the sky it fell through, and keeps a little of its light.
      </Epigraph>
      <Epigraph dropCap author="Survey log" source="Entry 214">
        <p>
          When we split the core open the light did not spill out as we feared. It rose slowly, the way
          water finds a crack, and settled in the grain as if it had always lived there and had only been
          waiting for the stone to give.
        </p>
      </Epigraph>
    </div>
  );
}
