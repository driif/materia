import { Stepper } from '../../lib/components/Stepper/Stepper';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'stepper',
  title: 'Stepper',
  group: 'Navigation',
  order: 4,
  blurb: 'Stones along a carved path. Light runs through the path you have walked; the stone you stand on breathes.',
};

export function Demo() {
  return <Stepper steps={['Survey', 'Excavate', 'Catalogue', 'Seal']} current={2} label="Expedition" />;
}
