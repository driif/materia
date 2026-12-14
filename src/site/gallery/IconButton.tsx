import { useState } from 'react';
import { IconButton } from '../../lib/components/IconButton/IconButton';
import { CompassSign, EyeSign, FeatherSign, GemSign, SearchSign } from '../../lib/core/icons';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'icon-button',
  title: 'IconButton',
  group: 'Actions',
  order: 2,
  blurb: 'A worn pebble with a sign carved in it; the carving fills with light. Can stay lit as a toggle.',
};

export function Demo() {
  const [watch, setWatch] = useState(true);
  return (
    <div className="demo-row">
      <IconButton label="Search" icon={<SearchSign />} size="sm" />
      <IconButton label="Navigate" icon={<CompassSign />} />
      <IconButton label="Write" icon={<FeatherSign />} />
      <IconButton label="Watch" icon={<EyeSign />} lit={watch} aria-pressed={watch} onClick={() => setWatch(!watch)} />
      <IconButton label="Collect gem" icon={<GemSign />} size="lg" />
    </div>
  );
}
