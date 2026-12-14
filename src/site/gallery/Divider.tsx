import { Divider } from '../../lib/components/Divider/Divider';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'divider',
  title: 'Divider',
  group: 'Lettering',
  order: 4,
  blurb: 'A rule cut across the surface, with a crystal or a lit rune set at its centre, to part sections.',
};

export function Demo() {
  return (
    <div className="demo-stack">
      <Divider />
      <Divider ornament="rune" seed="divider:ansuz" />
    </div>
  );
}
