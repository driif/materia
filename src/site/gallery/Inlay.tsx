import { Inlay } from '../../lib/components/Inlay/Inlay';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'inlay',
  title: 'Inlay',
  group: 'Surfaces',
  order: 3,
  blurb: 'An image set into a recess cut in the slab, below its rim, with a caption carved beneath.',
};

// A drawn eclipse standing in for a photograph: nebula and stars, then the corona's streamers,
// then the moon's disc with a bright inner ring.
const space = {
  position: 'relative',
  background: [
    'radial-gradient(circle at 18% 22%, #fff 0 0.35%, transparent 0.55%)',
    'radial-gradient(circle at 80% 72%, #fff 0 0.3%, transparent 0.5%)',
    'radial-gradient(circle at 35% 64%, #dff 0 0.22%, transparent 0.4%)',
    'radial-gradient(circle at 72% 16%, #fff 0 0.2%, transparent 0.4%)',
    'radial-gradient(circle at 90% 44%, #fde 0 0.25%, transparent 0.45%)',
    'radial-gradient(ellipse 65% 45% at 20% 82%, rgb(150 60 220 / 0.5), transparent 70%)',
    'radial-gradient(ellipse 55% 35% at 88% 12%, rgb(0 170 160 / 0.35), transparent 70%)',
    'radial-gradient(ellipse 40% 60% at 60% 50%, rgb(40 70 200 / 0.3), transparent 70%)',
    'linear-gradient(160deg, #04060f, #0b0a1f 55%, #140619)',
  ].join(', '),
} as const;
const corona = {
  position: 'absolute',
  inset: 0,
  background: 'repeating-conic-gradient(from 8deg at 58% 46%, rgb(190 245 255 / 0.55) 0deg 1.5deg, transparent 2.5deg 9deg, rgb(160 220 255 / 0.3) 10deg 11deg, transparent 12deg 17deg)',
  mask: 'radial-gradient(circle at 58% 46%, #000 14%, rgb(0 0 0 / 0.35) 22%, transparent 36%)',
  filter: 'blur(1.5px)',
} as const;
const moon = {
  position: 'absolute',
  inset: 0,
  background: [
    'radial-gradient(circle at 58% 46%, #010102 0 14.6%, transparent 15%)',
    'radial-gradient(circle at 58% 46%, #fff 0 15.2%, #c8fbff 16.2%, rgb(90 220 255 / 0.5) 19%, rgb(60 120 255 / 0.15) 27%, transparent 40%)',
  ].join(', '),
} as const;

export function Demo() {
  return (
    <div className="demo-row">
      <Inlay caption="The eclipse over the fall site" seed="inlay:eclipse">
        <div role="img" aria-label="A black disc ringed by blue-white light against a violet nebula" style={space}>
          <div style={corona} />
          <div style={moon} />
        </div>
      </Inlay>
    </div>
  );
}
