import { useState } from 'react';
import { Dial } from '../../lib/components/Dial/Dial';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'dial',
  title: 'Dial',
  group: 'Instruments',
  order: 2,
  blurb: 'A stone knob in a carved ring: turn it by dragging around it or with the arrow keys, the ticks it passes burn.',
};

export function Demo() {
  const [gain, setGain] = useState(6);
  const [heat, setHeat] = useState(35);
  return (
    <div className="demo-row" style={{ gap: '3rem' }}>
      <div className="demo-stack" style={{ justifyItems: 'center', gap: '1.2rem' }}>
        <Dial value={gain} onChange={setGain} label="Gain" seed="dial:gain" />
        <p className="ma-carved">Gain · {gain}</p>
      </div>
      <div className="demo-stack" style={{ justifyItems: 'center', gap: '1.2rem' }}>
        <Dial
          value={heat}
          onChange={setHeat}
          min={0}
          max={100}
          step={5}
          label="Kiln heat"
          valueText={(v) => `${v} percent`}
          seed="dial:heat"
        />
        <p className="ma-carved">Kiln heat · {heat}%</p>
      </div>
    </div>
  );
}
