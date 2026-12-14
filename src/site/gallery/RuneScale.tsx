import { useState } from 'react';
import { RuneScale } from '../../lib/components/RuneScale/RuneScale';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'rune-scale',
  title: 'RuneScale',
  group: 'Instruments',
  order: 1,
  blurb: 'Standing stones as a slider: drag along the row or use the arrow keys, the lit runes burn.',
};

export function Demo() {
  const [value, setValue] = useState(9);
  return (
    <div className="demo-stack">
      <RuneScale value={value} onChange={setValue} label="Exposure" />
      <p className="ma-carved">
        Exposure · {value} of 16
      </p>
    </div>
  );
}
