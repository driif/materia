import { useState } from 'react';
import { type Relic, Reliquary } from '../../lib/components/Reliquary/Reliquary';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'reliquary',
  title: 'Reliquary',
  group: 'Workbench',
  order: 4,
  blurb: 'An inventory of rune-cut relics in square cells; lift one into another cell and whatever lies there swaps places.',
};

const relic = (id: string, name: string, rare?: boolean): Relic => ({ id, name, rare });

const START: (Relic | null)[] = [
  relic('r-fehu', 'Stone of plenty'),
  null,
  relic('r-ansuz', 'Speaking stone'),
  relic('r-star', 'Fallen star', true),
  null,
  relic('r-thorn', 'Thorn stone'),
  null,
  relic('r-ward', 'Warding stone'),
  relic('r-tide', 'Tide stone'),
  null,
  relic('r-eye', 'Eye of the deep', true),
  null,
];

export function Demo() {
  const [cells, setCells] = useState(START);
  return <Reliquary cells={cells} onChange={setCells} />;
}
