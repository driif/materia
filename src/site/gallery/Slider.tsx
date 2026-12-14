import { useState } from 'react';
import { Slider } from '../../lib/components/Slider/Slider';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'slider',
  title: 'Slider',
  group: 'Fields',
  order: 6,
  blurb: 'A stone puck in a cut groove; the groove behind it fills with crystal light as far as the puck is pushed.',
};

export function Demo() {
  const [depth, setDepth] = useState(42);
  const [weight, setWeight] = useState(1.6);
  return (
    <div className="demo-stack" style={{ maxWidth: '34rem' }}>
      <Slider label="Depth of cut" value={depth} onChange={setDepth} valueText={(v) => `${v} mm`} />
      <Slider
        label="Weight"
        value={weight}
        onChange={setWeight}
        min={0}
        max={5}
        step={0.1}
        valueText={(v) => `${v.toFixed(1)} kg`}
      />
      <Slider label="Age" value={70} onChange={() => {}} valueText={(v) => `${v} aeons`} disabled />
    </div>
  );
}
