import { type Key, type ReactNode, type Ref, type TableHTMLAttributes, useState } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface LedgerColumn<T> {
  key: keyof T & string;
  /** Carved in the header. */
  label: string;
  /** Right-aligned, in old-style figures. */
  numeric?: boolean;
  /** The header becomes a button that sorts by this column. */
  sortable?: boolean;
  /** Cell content; defaults to the row's value at `key`. */
  render?: (row: T) => ReactNode;
}

export interface LedgerSort {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface LedgerProps<T> extends Omit<TableHTMLAttributes<HTMLTableElement>, 'children'> {
  /** Names the table; cut above it. */
  caption: ReactNode;
  columns: LedgerColumn<T>[];
  rows: T[];
  rowKey: (row: T) => Key;
  /** Current order. Leave unset to let the ledger keep its own. */
  sort?: LedgerSort | null;
  defaultSort?: LedgerSort | null;
  onSortChange?: (sort: LedgerSort) => void;
  /** Shapes the field the table is cut into. */
  seed?: string;
  ref?: Ref<HTMLTableElement>;
}

function compare(a: unknown, b: unknown) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, { numeric: true });
}

/** A table cut into a shallow field of the stone; rows are lit faintly from beneath under the hand. */
export function Ledger<T>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  defaultSort = null,
  onSortChange,
  seed = 'ledger',
  className,
  ...props
}: LedgerProps<T>) {
  const [own, setOwn] = useState(defaultSort);
  const order = sort === undefined ? own : sort;
  const sorted = order
    ? [...rows].sort(
        (a, b) =>
          compare(a[order.key as keyof T], b[order.key as keyof T]) * (order.direction === 'ascending' ? 1 : -1),
      )
    : rows;
  const sortBy = (key: string) => {
    const next: LedgerSort = {
      key,
      direction: order?.key === key && order.direction === 'ascending' ? 'descending' : 'ascending',
    };
    setOwn(next);
    onSortChange?.(next);
  };

  return (
    <div className={cx('ma-ledger', className)}>
      <Piece seed={seed} sunken aspect={2.6} rough={0.3} />
      <div className="ma-ledger__scroll">
        <table {...props} className="ma-ledger__table">
          <caption className="ma-carved ma-ledger__caption">{caption}</caption>
          <thead>
            <tr>
              {columns.map((column) => {
                const active = order?.key === column.key ? order.direction : undefined;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    className={cx(column.numeric && 'ma-ledger__numeric')}
                    aria-sort={column.sortable ? (active ?? 'none') : undefined}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        className="ma-ledger__sort"
                        data-active={active ? true : undefined}
                        onClick={() => sortBy(column.key)}
                      >
                        {!column.numeric && column.label}
                        <svg viewBox="0 0 12 12" aria-hidden="true" data-direction={active}>
                          <path d="M3 4.5l3-3 3 3M3 7.5l3 3 3-3" />
                        </svg>
                        {column.numeric && column.label}
                      </button>
                    ) : (
                      column.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((column) => (
                  <td key={column.key} className={cx(column.numeric && 'ma-ledger__numeric')}>
                    {column.render ? column.render(row) : String(row[column.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
