import { Accordion } from '../../lib/components/Accordion/Accordion';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'accordion',
  title: 'Accordion',
  group: 'Navigation',
  order: 2,
  blurb: 'Hinged stone lids over sunken compartments; lift one and light rises from what lies beneath.',
};

const ITEMS = [
  {
    id: 'origin',
    title: 'Where it was found',
    content: 'Under two metres of glacial till, wedged in a seam of older rock that should not be there.',
  },
  {
    id: 'composition',
    title: 'What it is made of',
    content: 'Calcite and a lattice no instrument can name. The veins glow brighter in the cold.',
  },
  {
    id: 'handling',
    title: 'How to handle it',
    content: 'Gloves, always. Never leave it in direct light for more than an hour.',
  },
];

export function Demo() {
  return <Accordion items={ITEMS} exclusive defaultOpen={['composition']} />;
}
