import { useState } from 'react';
import { GemRating } from '../../lib/components/GemRating/GemRating';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'gem-rating',
  title: 'GemRating',
  group: 'Instruments',
  order: 5,
  blurb: 'Carved sockets set with rare gems: hover to try a rating, click or use the arrow keys to set it.',
};

export function Demo() {
  const [rating, setRating] = useState(3);
  return (
    <div className="demo-stack">
      <div className="demo-stack" style={{ gap: '0.8rem' }}>
        <GemRating value={rating} onChange={setRating} label="Rarity of the find" seed="gem:find" />
        <p className="ma-carved">Rarity · {rating} of 5</p>
      </div>
      <div className="demo-stack" style={{ gap: '0.8rem' }}>
        <GemRating value={4} max={7} readOnly label="Survey grade" seed="gem:grade" />
        <p className="ma-carved">Survey grade · read only</p>
      </div>
    </div>
  );
}
