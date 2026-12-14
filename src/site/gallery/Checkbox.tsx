import { useState } from 'react';
import { Checkbox } from '../../lib/components/Checkbox/Checkbox';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'checkbox',
  title: 'Checkbox',
  group: 'Fields',
  order: 3,
  blurb: 'A socket cut into the stone; checking it sets a lit crystal into the socket.',
};

const SAMPLES = ['Weighed', 'Photographed', 'Sealed in lead'];

export function Demo() {
  const [done, setDone] = useState<string[]>(['Weighed']);
  return (
    <div className="demo-stack">
      <div className="demo-row">
        {SAMPLES.map((s) => (
          <Checkbox
            key={s}
            label={s}
            checked={done.includes(s)}
            onChange={(on) => setDone(on ? [...done, s] : done.filter((d) => d !== s))}
          />
        ))}
      </div>
      <div className="demo-row">
        <Checkbox label="Returned to the vault" checked disabled />
        <Checkbox label="Opened" disabled />
      </div>
    </div>
  );
}
