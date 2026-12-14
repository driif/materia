import type { ComponentType } from 'react';

export const GROUPS = [
  'Actions',
  'Lettering',
  'Fields',
  'Instruments',
  'Surfaces',
  'Navigation',
  'Overlays',
  'Workbench',
] as const;

export type GalleryEntry = {
  /** Anchor id, kebab-case. */
  id: string;
  title: string;
  group: (typeof GROUPS)[number];
  /** Position within the group. */
  order: number;
  /** One sentence for the reader: what it is and when to use it. */
  blurb: string;
};

export type GalleryModule = { meta: GalleryEntry; Demo: ComponentType };
