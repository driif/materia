import { Button } from '../../lib/components/Button/Button';
import { StarSign } from '../../lib/core/icons';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'button',
  title: 'Button',
  group: 'Actions',
  order: 1,
  blurb: 'A cut stone tablet. Light rises from its fracture under the hand; the awake one breathes.',
};

export function Demo() {
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button variant="awake">Begin survey</Button>
        <Button>Catalogue</Button>
        <Button variant="rare" icon={<StarSign />}>
          Rare find
        </Button>
        <Button variant="danger">Shatter</Button>
      </div>
      <div className="demo-row">
        <Button size="sm">Small</Button>
        <Button size="lg" variant="awake">
          Large
        </Button>
        <Button disabled>Sealed</Button>
      </div>
    </div>
  );
}
