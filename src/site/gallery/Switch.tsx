import { useState } from 'react';
import { Switch } from '../../lib/components/Switch/Switch';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'switch',
  title: 'Switch',
  group: 'Fields',
  order: 5,
  blurb: 'A stone lever in a cut track; slide it across and the crystal vein beneath it wakes.',
};

export function Demo() {
  const [lamp, setLamp] = useState(true);
  const [seal, setSeal] = useState(false);
  return (
    <div className="demo-stack">
      <div className="demo-row" style={{ gap: '3rem' }}>
        <Switch label="Lantern" checked={lamp} onChange={setLamp} />
        <Switch label="Seal the vault" checked={seal} onChange={setSeal} />
      </div>
      <div className="demo-row" style={{ gap: '3rem' }}>
        <Switch label="Tide lock" checked disabled />
        <Switch label="Bellows" disabled />
      </div>
    </div>
  );
}
