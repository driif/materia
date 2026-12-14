import { useState } from 'react';
import { Select } from '../../lib/components/Select/Select';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'select',
  title: 'Select',
  group: 'Fields',
  order: 2,
  blurb: 'A stone selector that opens a thin slab of options; for picking one from a short, known list.',
};

const STONES = [
  { value: 'marble', label: 'Glacial marble' },
  { value: 'obsidian', label: 'Obsidian' },
  { value: 'meteorite', label: 'Iron meteorite' },
  { value: 'moldavite', label: 'Moldavite' },
  { value: 'amber', label: 'Amber' },
];

export function Demo() {
  const [stone, setStone] = useState('meteorite');
  const [vault, setVault] = useState<string>();
  return (
    <div className="demo-row" style={{ alignItems: 'flex-end', gap: '2.4rem' }}>
      <Select label="Material" options={STONES} value={stone} onChange={setStone} />
      <Select
        label="Vault"
        options={[
          { value: 'north', label: 'North vault' },
          { value: 'deep', label: 'The deep vault' },
        ]}
        value={vault}
        onChange={setVault}
      />
      <Select label="Kiln" options={STONES} value="amber" onChange={() => {}} disabled />
    </div>
  );
}
