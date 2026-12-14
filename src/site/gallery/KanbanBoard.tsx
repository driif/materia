import { useState } from 'react';
import { KanbanBoard, type KanbanColumn } from '../../lib/components/KanbanBoard/KanbanBoard';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'kanban-board',
  title: 'KanbanBoard',
  group: 'Workbench',
  order: 2,
  blurb: 'Channels cut into the surface, one per stage; carry the stone cards between them as the work moves on.',
};

const START: KanbanColumn[] = [
  {
    id: 'found',
    title: 'Found',
    items: [
      { id: 'k-shard', title: 'Glassy shard', detail: 'Crater rim' },
      { id: 'k-nodule', title: 'Iron nodule', detail: 'Riverbed' },
      { id: 'k-geode', title: 'Split geode', detail: 'North cave' },
    ],
  },
  {
    id: 'cut',
    title: 'Cutting',
    items: [{ id: 'k-slab', title: 'Turquoise slab', detail: 'Saw two' }],
  },
  {
    id: 'set',
    title: 'Set',
    items: [
      { id: 'k-ring', title: 'Ember ring', detail: 'Oak mount' },
      { id: 'k-lens', title: 'Star lens', detail: 'Rare' },
    ],
  },
];

export function Demo() {
  const [columns, setColumns] = useState(START);
  return <KanbanBoard columns={columns} onChange={setColumns} label="Cutting workshop" />;
}
