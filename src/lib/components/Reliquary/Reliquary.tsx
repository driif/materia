import { type CSSProperties, type HTMLAttributes, type Ref, useLayoutEffect, useMemo, useRef } from 'react';
import { cx } from '../../core/cx';
import { random } from '../../core/geometry';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';
import { useDragList } from '../../core/useDragList';

export interface Relic {
  id: string;
  name: string;
  /** Lit in the rare colour: amethyst in marble, garnet in oak. */
  rare?: boolean;
}

export interface ReliquaryAnnouncement {
  phase: 'lift' | 'move' | 'drop' | 'cancel';
  relic: Relic;
  /** The cell in question, counted from 0 in reading order. */
  cell: number;
  columns: number;
  /** The relic already lying in that cell, which swaps places on a drop. */
  occupant?: Relic;
}

export interface ReliquaryProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** What lies in each cell, in reading order; `null` for an empty one. */
  cells: (Relic | null)[];
  onChange: (cells: (Relic | null)[]) => void;
  columns?: number;
  /** Accessible name of the grid. */
  label?: string;
  /** Accessible name of each relic. */
  relicLabel?: (relic: Relic, cell: number, columns: number) => string;
  /** How to move a relic with the keyboard, read with each relic. */
  instructions?: string;
  /** What a screen reader hears as a relic is lifted, moved, set down or put back. */
  announce?: (announcement: ReliquaryAnnouncement) => string;
  ref?: Ref<HTMLDivElement>;
}

const place = (cell: number, columns: number) =>
  `row ${Math.floor(cell / columns) + 1}, column ${(cell % columns) + 1}`;

const defaultAnnounce = ({ phase, relic, cell, columns, occupant }: ReliquaryAnnouncement) => {
  const where = place(cell, columns);
  if (phase === 'lift') return `${relic.name} lifted from ${where}.`;
  if (phase === 'move') return `${where}, ${occupant ? `holding ${occupant.name}` : 'empty'}.`;
  if (phase === 'cancel') return `${relic.name} put back at ${where}.`;
  return `${relic.name} set at ${where}${occupant ? `, ${occupant.name} moved to its place` : ''}.`;
};

const cellId = (i: number) => `cell:${i}`;
const indexOf = (container: string) => Number(container.slice(5));

/**
 * A grid of square cells cut into a stone case, each holding a rune-cut relic. Lift a relic and
 * set it in another cell; one already there takes its place. Pointer, touch or keyboard (the
 * arrow keys step through the cells in reading order).
 */
export function Reliquary({
  cells,
  onChange,
  columns = 4,
  label = 'Reliquary',
  relicLabel = (relic, cell, cols) => `${relic.name}, ${place(cell, cols)}`,
  instructions = 'Press Space to lift a relic, the arrow keys to step through the cells, Space again to set it down, Escape to cancel.',
  announce = defaultAnnounce,
  className,
  style,
  ...props
}: ReliquaryProps) {
  const rows = Math.ceil(cells.length / columns);
  const cellEls = useRef<(HTMLElement | null)[]>([]);
  const before = useRef(cells);
  const dropped = useRef<string | null>(null);

  // The drag hook glides the dropped relic into place; the one it displaced glides back too.
  useLayoutEffect(() => {
    const prev = before.current;
    before.current = cells;
    cells.forEach((relic, i) => {
      const from = prev.findIndex((r) => r?.id === relic?.id);
      const el = cellEls.current[i]?.querySelector<HTMLElement>('.ma-reliquary__relic');
      const old = cellEls.current[from];
      if (!relic || relic.id === dropped.current || from < 0 || from === i || !el || !old) return;
      const a = old.getBoundingClientRect();
      const b = el.parentElement?.getBoundingClientRect() ?? a;
      el.style.setProperty('--_settle-x', `${a.left - b.left}px`);
      el.style.setProperty('--_settle-y', `${a.top - b.top}px`);
      el.setAttribute('data-settling', '');
    });
    dropped.current = null;
  }, [cells]);
  const { drag, message, instructionsId, itemProps, handleProps, containerProps } = useDragList({
    slots: true,
    containers: cells.map((relic, i) => ({ id: cellId(i), items: relic ? [relic.id] : [] })),
    onDrop: (id, from, to) => {
      dropped.current = id;
      const next = [...cells];
      const a = indexOf(from.container);
      const b = indexOf(to.container);
      [next[a], next[b]] = [next[b], next[a]];
      onChange(next);
    },
    announce: (a) => {
      const cell = indexOf(a.container);
      const relic = cells.find((r) => r?.id === a.item) as Relic;
      const there = cells[cell];
      return announce({
        phase: a.phase,
        relic,
        cell,
        columns,
        occupant: there && there.id !== relic.id ? there : undefined,
      });
    },
  });

  return (
    <div
      {...props}
      className={cx('ma-reliquary', className)}
      role="group"
      aria-label={label}
      data-dragging={drag ? '' : undefined}
      style={{ ...style, '--_columns': columns } as CSSProperties}
    >
      <Piece seed="reliquary" aspect={columns / rows} rough={0.45} depth="lg" />
      {cells.map((relic, i) => {
        const cell = containerProps(cellId(i));
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: a cell is a place; its index is its identity.
            key={i}
            className="ma-reliquary__cell"
            {...cell}
            ref={(el) => {
              cellEls.current[i] = el;
              return cell.ref(el);
            }}
          >
            <span className="ma-reliquary__pit">
              <Piece seed={`reliquary-cell:${i}`} aspect={1} rough={0.5} sunken />
            </span>
            {relic && (
              <span
                {...itemProps(relic.id)}
                className="ma-reliquary__relic"
                data-rare={relic.rare || undefined}
              >
                <button
                  type="button"
                  className="ma-reliquary__grip"
                  aria-label={relicLabel(relic, i, columns)}
                  title={relic.name}
                  {...handleProps(relic.id)}
                >
                  <Piece seed={`relic:${relic.id}`} aspect={1} rough={1.3} depth="sm" fractures={1} reach={0.5} />
                  <Rune seed={relic.id} />
                </button>
              </span>
            )}
          </span>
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

function Rune({ seed }: { seed: string }) {
  const d = useMemo(() => RUNES[Math.floor(random(`relic-rune:${seed}`)() * RUNES.length)], [seed]);
  return (
    <svg className="ma-reliquary__rune" viewBox="0 0 10 16" aria-hidden="true">
      <path className="ma-reliquary__groove" d={d} />
      <path className="ma-reliquary__fire" d={d} />
    </svg>
  );
}
