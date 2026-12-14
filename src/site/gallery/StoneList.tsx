import { useState } from 'react';
import { StoneList, type StoneListItem } from '../../lib/components/StoneList/StoneList';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'stone-list',
  title: 'StoneList',
  group: 'Workbench',
  order: 1,
  blurb: 'Tablets you lift by their carved grip and set down in a new order, by hand or with Space and the arrow keys.',
};

const START: StoneListItem[] = [
  { id: 'scarp', title: 'Survey the northern scarp', detail: 'Field · two days' },
  { id: 'shards', title: 'Catalogue the fallen shards', detail: 'Archive · 41 pieces' },
  { id: 'vein', title: 'Trace the turquoise vein', detail: 'Quarry · level three' },
  { id: 'lens', title: 'Grind the observatory lens', detail: 'Workshop' },
  { id: 'chart', title: 'Chart the night of the fall', detail: 'Star table · rare' },
];

export function Demo() {
  const [items, setItems] = useState(START);
  return <StoneList items={items} onChange={setItems} label="Expedition order" />;
}
