import { Medallion } from '../../lib/components/Medallion/Medallion';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'medallion',
  title: 'Medallion',
  group: 'Surfaces',
  order: 4,
  blurb: 'An avatar: a worn stone disc with initials carved in or a portrait inlaid, and a crystal in the rim for status.',
};

const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><radialGradient id="g" cx="40%" cy="30%"><stop offset="0" stop-color="#3a4d8f"/><stop offset="1" stop-color="#0c0f24"/></radialGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="32" r="13" fill="#c9d3e8"/><path d="M14 80c2-18 13-27 26-27s24 9 26 27z" fill="#c9d3e8"/></svg>',
)}`;

export function Demo() {
  return (
    <div className="demo-row">
      <Medallion name="Ada Vance" size="sm" />
      <Medallion name="Oren Halde" status="awake" statusLabel="online" />
      <Medallion name="Ilse Marr" status="rare" statusLabel="away" />
      <Medallion name="Tomas Reyes" src={portrait} status="danger" statusLabel="do not disturb" />
      <Medallion name="Kessel Survey" size="lg" status="awake" statusLabel="online" />
    </div>
  );
}
