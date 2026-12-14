import { useState } from 'react';
import { Menu } from '../../lib/components/Menu/Menu';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'menu',
  title: 'Menu',
  group: 'Overlays',
  order: 4,
  blurb: 'A stone that opens a slab of carved entries; the one under your hand fills with light.',
};

export function Demo() {
  const [last, setLast] = useState('nothing yet');
  const pick = (what: string) => () => setLast(what);
  return (
    <div className="demo-row">
      <Menu
        label="Fragment"
        items={[
          { id: 'inspect', label: 'Inspect', onSelect: pick('Inspect') },
          { id: 'catalogue', label: 'Catalogue', onSelect: pick('Catalogue') },
          { id: 'move', label: 'Move to drawer', onSelect: pick('Move to drawer') },
          { id: 'seal', label: 'Seal away', onSelect: pick('Seal away') },
        ]}
      />
      <p className="ma-text">Chosen: {last}</p>
    </div>
  );
}
