import { useState } from 'react';
import { Tabs } from '../../lib/components/Tabs/Tabs';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'tabs',
  title: 'Tabs',
  group: 'Navigation',
  order: 1,
  blurb: 'Tablets standing in a carved slot; the chosen one rises with light in its crack, its panel cut into the stone below.',
};

const TABS = [
  { id: 'finds', label: 'Finds', panel: 'Eleven fragments logged from the northern trench, two of them veined with crystal.' },
  { id: 'strata', label: 'Strata', panel: 'Four layers above bedrock; the third is scorched, as if something fell and burned.' },
  { id: 'notes', label: 'Field notes', panel: 'The fractured slab hums faintly at dusk. Keep it away from the other samples.' },
];

export function Demo() {
  const [tab, setTab] = useState('finds');
  return <Tabs tabs={TABS} value={tab} onChange={setTab} label="Survey" />;
}
