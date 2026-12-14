import { useState } from 'react';
import { Button } from '../../lib/components/Button/Button';
import { Numeral } from '../../lib/components/Numeral/Numeral';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'numeral',
  title: 'Numeral',
  group: 'Instruments',
  order: 6,
  blurb: 'A stat readout carved into a small plate; a new value counts up with light running through the figures.',
};

export function Demo() {
  const [finds, setFinds] = useState(1284);
  const [last, setLast] = useState(36);
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Numeral value={finds} caption="Finds logged" delta={last} />
        <Numeral value={73} caption="Depth, metres" delta={-4} format={(n) => n.toFixed(0)} />
        <Numeral value={0.42} caption="Purity" format={(n) => `${Math.round(n * 100)}%`} />
      </div>
      <div className="demo-row">
        <Button
          variant="awake"
          size="sm"
          onClick={() => {
            const found = 20 + Math.round(Math.random() * 180);
            setLast(found);
            setFinds((f) => f + found);
          }}
        >
          Log a dig
        </Button>
      </div>
    </div>
  );
}
