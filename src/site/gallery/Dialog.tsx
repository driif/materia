import { useState } from 'react';
import { Button } from '../../lib/components/Button/Button';
import { Dialog } from '../../lib/components/Dialog/Dialog';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'dialog',
  title: 'Dialog',
  group: 'Overlays',
  order: 1,
  blurb: 'A heavy slab lowered over the dimmed workbench; it settles with a jolt that wakes the light in its cracks.',
};

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the vault</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Seal the vault?"
        actions={
          <>
            <Button size="sm" onClick={() => setOpen(false)}>
              Not yet
            </Button>
            <Button size="sm" variant="awake" onClick={() => setOpen(false)}>
              Seal it
            </Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          The fragments inside will sleep until the next expedition. Nothing can be added once the slab is down.
        </p>
      </Dialog>
    </>
  );
}
