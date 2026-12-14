import { useState } from 'react';
import { Radio, RadioGroup } from '../../lib/components/RadioGroup/RadioGroup';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'radio-group',
  title: 'Radio group',
  group: 'Fields',
  order: 4,
  blurb: 'Round sockets in a row of stone; the chosen one holds a polished gem lit from inside.',
};

export function Demo() {
  const [origin, setOrigin] = useState('fall');
  return (
    <div className="demo-row" style={{ alignItems: 'flex-start', gap: '4rem' }}>
      <RadioGroup legend="Origin" value={origin} onChange={setOrigin}>
        <Radio value="fall" label="Fallen from the sky" />
        <Radio value="vein" label="Cut from a vein" />
        <Radio value="river" label="Washed up by the river" />
      </RadioGroup>
      <RadioGroup legend="Grade" value="fine" disabled>
        <Radio value="fine" label="Fine" />
        <Radio value="flawed" label="Flawed" />
      </RadioGroup>
    </div>
  );
}
