import { Button } from '../../lib/components/Button/Button';
import { IconButton } from '../../lib/components/IconButton/IconButton';
import { Tooltip } from '../../lib/components/Tooltip/Tooltip';
import { CompassSign, GemSign } from '../../lib/core/icons';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'tooltip',
  title: 'Tooltip',
  group: 'Overlays',
  order: 2,
  blurb: 'A small stone tag that hangs beside an element while you hover or focus it.',
};

export function Demo() {
  return (
    <div className="demo-row">
      <Tooltip content="Bearing to the impact site">
        <IconButton label="Bearing" icon={<CompassSign />} />
      </Tooltip>
      <Tooltip content="Only three were ever found">
        <IconButton label="Rarity" icon={<GemSign />} />
      </Tooltip>
      <Tooltip content="Logs the fragment and seals its drawer">
        <Button>Catalogue</Button>
      </Tooltip>
    </div>
  );
}
