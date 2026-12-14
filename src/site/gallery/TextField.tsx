import { useState } from 'react';
import { TextField } from '../../lib/components/TextField/TextField';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'text-field',
  title: 'Text field',
  group: 'Fields',
  order: 1,
  blurb: 'A groove chiseled into the surface; what you type lies in it like inlay, and light seeps along its edges while it has focus.',
};

export function Demo() {
  const [name, setName] = useState('Vessel of the third moon');
  const [site, setSite] = useState('Crater 7');
  const [notes, setNotes] = useState('');
  const siteError = /\d/.test(site) ? undefined : 'Name the crater by its number.';
  return (
    <div className="demo-stack" style={{ maxWidth: '34rem' }}>
      <TextField label="Find" value={name} onChange={(e) => setName(e.target.value)} />
      <TextField
        label="Site"
        value={site}
        onChange={(e) => setSite(e.target.value)}
        hint="Craters are numbered from the north rim."
        error={siteError}
      />
      <TextField
        label="Field notes"
        multiline
        placeholder="Colour, weight, the way it holds light…"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <TextField label="Catalogue number" defaultValue="MA-0417" disabled />
    </div>
  );
}
