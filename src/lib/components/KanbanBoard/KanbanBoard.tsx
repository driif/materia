import { type HTMLAttributes, type Ref, useId } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';
import { type DragAnnouncement, useDragList } from '../../core/useDragList';
import { Tablet, TabletSlot } from '../StoneList/Tablet';

export interface KanbanCard {
  id: string;
  title: string;
  /** A short line carved in small capitals under the title. */
  detail?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  items: KanbanCard[];
}

export interface KanbanBoardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  columns: KanbanColumn[];
  onChange: (columns: KanbanColumn[]) => void;
  /** Accessible name of the board. */
  label?: string;
  /** Accessible name of each card's grip. */
  gripLabel?: (card: KanbanCard) => string;
  /** How to move a card with the keyboard, read with each grip. */
  instructions?: string;
  /** What a screen reader hears as a card is lifted, moved, dropped or put back. */
  announce?: (announcement: DragAnnouncement, card: KanbanCard, column: KanbanColumn) => string;
  ref?: Ref<HTMLDivElement>;
}

const defaultAnnounce = (
  { phase, position, count }: DragAnnouncement,
  { title }: KanbanCard,
  column: KanbanColumn,
) =>
  ({
    lift: `${title} lifted from ${column.title}, position ${position} of ${count}.`,
    move: `${column.title}, position ${position} of ${count}.`,
    drop: `${title} set down in ${column.title}, position ${position} of ${count}.`,
    cancel: `Move cancelled, ${title} back in ${column.title}.`,
  })[phase];

/**
 * Columns cut as long channels into the surface, with stone cards moved between and within
 * them by pointer, touch or keyboard (arrows left and right change column).
 */
export function KanbanBoard({
  columns,
  onChange,
  label = 'Board',
  gripLabel = (card) => `Move ${card.title}`,
  instructions = 'Press Space to lift, the arrow keys to move within and between columns, Space again to set down, Escape to cancel.',
  announce = defaultAnnounce,
  className,
  ...props
}: KanbanBoardProps) {
  const baseId = useId();
  const cards = columns.flatMap((c) => c.items);
  const columnOf = (id: string) => columns.find((c) => c.id === id) ?? columns[0];
  const { drag, message, instructionsId, itemProps, handleProps, containerProps } = useDragList({
    containers: columns.map((c) => ({ id: c.id, items: c.items.map((i) => i.id) })),
    onDrop: (id, from, to) => {
      const card = columnOf(from.container).items[from.index];
      const without = columns.map((c) => ({ ...c, items: c.items.filter((i) => i.id !== id) }));
      onChange(
        without.map((c) =>
          c.id === to.container ? { ...c, items: c.items.toSpliced(to.index, 0, card) } : c,
        ),
      );
    },
    announce: (a) =>
      announce(a, cards.find((c) => c.id === a.item) ?? cards[0], columnOf(a.container)),
  });

  return (
    <div
      {...props}
      className={cx('ma-kanban', className)}
      role="group"
      aria-label={label}
      data-dragging={drag ? '' : undefined}
    >
      {columns.map((column) => {
        const titleId = `${baseId}-${column.id}`;
        return (
          <div key={column.id} className="ma-kanban__column">
            <div className="ma-kanban__head">
              <span id={titleId} className="ma-kanban__title">
                {column.title}
              </span>
              <span className="ma-kanban__count" aria-hidden="true">
                <Piece seed={`kanban-count:${column.id}`} shape="pebble" sunken />
                {column.items.length}
              </span>
            </div>
            <div
              className="ma-kanban__channel"
              data-origin={drag?.from.container === column.id || undefined}
              {...containerProps(column.id)}
            >
              <Piece seed={`kanban:${column.id}`} aspect={0.55} rough={0.3} sunken />
              {drag?.to.container === column.id && <TabletSlot seed={`kanban-slot:${column.id}`} />}
              <ol className="ma-kanban__cards" aria-labelledby={titleId}>
                {column.items.map((card) => (
                  <Tablet
                    key={card.id}
                    title={card.title}
                    detail={card.detail}
                    seed={`kanban:${card.id}`}
                    aspect={3.4}
                    fractures={2}
                    gripLabel={gripLabel(card)}
                    item={itemProps(card.id)}
                    handle={handleProps(card.id)}
                  />
                ))}
              </ol>
            </div>
          </div>
        );
      })}
      <p id={instructionsId} className="ma-visually-hidden">
        {instructions}
      </p>
      <p className="ma-visually-hidden" aria-live="assertive">
        {message}
      </p>
    </div>
  );
}
