import { Button } from '../../lib/components/Button/Button';
import { ToastShelf, useToasts } from '../../lib/components/Toast/Toast';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'toast',
  title: 'Toast',
  group: 'Overlays',
  order: 3,
  blurb: 'Tablets slide onto a shelf in the corner and stack; each burns down a fuse of light, which holds while you touch the shelf.',
};

export function Demo() {
  const { toasts, push, dismiss } = useToasts();
  return (
    <div className="demo-row">
      <Button onClick={() => push({ title: 'Fragment logged', message: 'Number 11 is in the northern drawer.' })}>
        Log a find
      </Button>
      <Button variant="rare" onClick={() => push({ title: 'Rare signal', message: 'The slab is humming again.', tone: 'rare' })}>
        Listen
      </Button>
      <Button variant="danger" onClick={() => push({ title: 'Seal cracked', message: 'Drawer 4 did not close.', tone: 'danger' })}>
        Force the seal
      </Button>
      <ToastShelf toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
