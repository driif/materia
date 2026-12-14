import { Seal } from '../../lib/components/Seal/Seal';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'seal',
  title: 'Seal',
  group: 'Lettering',
  order: 3,
  blurb: 'A small oval stone inlaid in the surface for a status or a count; a crystal set beside the letters gives its tone.',
};

export function Demo() {
  return (
    <div className="demo-row">
      <Seal>Archived</Seal>
      <Seal tone="awake">Active</Seal>
      <Seal tone="rare">Rare find</Seal>
      <Seal tone="danger">Unstable</Seal>
      <Seal tone="awake">12</Seal>
      <Seal>3</Seal>
    </div>
  );
}
