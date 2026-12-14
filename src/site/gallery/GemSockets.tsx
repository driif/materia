import { useState } from 'react';
import { type Gem, GemSockets } from '../../lib/components/GemSockets/GemSockets';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'gem-sockets',
  title: 'GemSockets',
  group: 'Workbench',
  order: 3,
  blurb: 'Set the loose crystals into the altar: each seats with a click and lights its channels, and a full altar wakes.',
};

const GEMS: Gem[] = [
  { id: 'tide', name: 'Tide turquoise', tint: 'turquoise' },
  { id: 'dusk', name: 'Dusk amethyst', tint: 'amethyst' },
  { id: 'heart', name: 'Heart garnet', tint: 'garnet' },
  { id: 'cinder', name: 'Cinder ember', tint: 'ember' },
];

export function Demo() {
  const [value, setValue] = useState<(string | null)[]>(['tide', null, null, null]);
  return <GemSockets gems={GEMS} value={value} onChange={setValue} />;
}
