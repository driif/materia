import { Breadcrumb } from '../../lib/components/Breadcrumb/Breadcrumb';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'breadcrumb',
  title: 'Breadcrumb',
  group: 'Navigation',
  order: 5,
  blurb: 'A trail carved into the surface with small runes between its stops; where you stand is lit.',
};

export function Demo() {
  return (
    <Breadcrumb
      items={[
        { label: 'Archive', href: '#breadcrumb' },
        { label: 'Northern trench', href: '#breadcrumb' },
        { label: 'Layer III', href: '#breadcrumb' },
        { label: 'Fragment 11' },
      ]}
    />
  );
}
