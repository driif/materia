import type { HTMLAttributes, Ref } from 'react';
import { cx } from '../../core/cx';
import { type DragAnnouncement, useDragList } from '../../core/useDragList';
import { Tablet, TabletSlot } from './Tablet';

export interface StoneListItem {
  id: string;
  title: string;
  /** A short line carved in small capitals under the title. */
  detail?: string;
}

export interface StoneListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: StoneListItem[];
  onChange: (items: StoneListItem[]) => void;
  /** Accessible name of the list. */
  label?: string;
  /** Accessible name of each tablet's grip. */
  gripLabel?: (item: StoneListItem) => string;
  /** How to move a tablet with the keyboard, read with each grip. */
  instructions?: string;
  /** What a screen reader hears as a tablet is lifted, moved, dropped or put back. */
  announce?: (announcement: DragAnnouncement, item: StoneListItem) => string;
  ref?: Ref<HTMLDivElement>;
}

const LIST = 'list';

const defaultAnnounce = ({ phase, position, count }: DragAnnouncement, { title }: StoneListItem) =>
  ({
    lift: `${title} lifted, position ${position} of ${count}.`,
    move: `Position ${position} of ${count}.`,
    drop: `${title} set down at position ${position} of ${count}.`,
    cancel: `Move cancelled, ${title} back at position ${position}.`,
  })[phase];

/** Roman numerals cut beside each place in the list. */
function roman(n: number) {
  const steps: [number, string][] = [
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let out = '';
  for (const [value, glyph] of steps) {
    while (n >= value) {
      out += glyph;
      n -= value;
    }
  }
  return out;
}

/**
 * Stone tablets laid in order: lift one by its carved grip and set it down elsewhere. Pointer,
 * touch, or keyboard (Space to lift, arrows to move, Space to set down, Escape to cancel).
 */
export function StoneList({
  items,
  onChange,
  label = 'Sortable list',
  gripLabel = (item) => `Move ${item.title}`,
  instructions = 'Press Space to lift, the arrow keys to move, Space again to set down, Escape to cancel.',
  announce = defaultAnnounce,
  className,
  ...props
}: StoneListProps) {
  const byId = (id: string) => items.find((i) => i.id === id) ?? items[0];
  const { drag, message, instructionsId, itemProps, handleProps, containerProps } = useDragList({
    containers: [{ id: LIST, items: items.map((i) => i.id) }],
    onDrop: (id, from, to) => {
      const next = items.filter((i) => i.id !== id);
      next.splice(to.index, 0, items[from.index]);
      onChange(next);
    },
    announce: (a) => announce(a, byId(a.item)),
  });

  return (
    <div {...props} className={cx('ma-stone-list', className)} data-dragging={drag ? '' : undefined}>
      <ol className="ma-stone-list__numerals" aria-hidden="true">
        {items.map((item, i) => (
          <li key={item.id}>{roman(i + 1)}</li>
        ))}
      </ol>
      <div className="ma-stone-list__bed" {...containerProps(LIST)}>
        {drag && <TabletSlot seed="stone-list:slot" />}
        <ol className="ma-stone-list__items" aria-label={label}>
          {items.map((item) => (
            <Tablet
              key={item.id}
              title={item.title}
              detail={item.detail}
              seed={`stone-list:${item.id}`}
              aspect={6}
              fractures={1}
              gripLabel={gripLabel(item)}
              item={itemProps(item.id)}
              handle={handleProps(item.id)}
            />
          ))}
        </ol>
      </div>
      <p id={instructionsId} className="ma-visually-hidden">
        {instructions}
      </p>
      <p className="ma-visually-hidden" aria-live="assertive">
        {message}
      </p>
    </div>
  );
}
