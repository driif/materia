import { RelicCard } from '../../lib/components/RelicCard/RelicCard';
import { StarSign } from '../../lib/core/icons';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'relic-card',
  title: 'RelicCard',
  group: 'Surfaces',
  order: 2,
  blurb: 'A tablet that turns over in the hand: an engraved sigil and title on the front, its record carved on the back.',
};

export function Demo() {
  return (
    <div className="demo-row">
      <RelicCard title="Kessel fragment">
        <p className="ma-carved">Origin</p>
        <p>Fell through the northern sky in the third winter; recovered from the crater rim.</p>
        <p className="ma-carved">Mass</p>
        <p>4.2 kilograms, its core still warm.</p>
      </RelicCard>
      <RelicCard title="Star of the deep" sigil={<StarSign />} defaultFlipped>
        <p className="ma-carved">Found</p>
        <p>Embedded in the ice shelf, two hundred fathoms down.</p>
        <p className="ma-carved">Nature</p>
        <p>A crystal that hums when the tide turns.</p>
      </RelicCard>
    </div>
  );
}
