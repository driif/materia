import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';
import { ChevronLeftSign, ChevronRightSign } from '../../core/icons';
import { Piece } from '../../core/Piece';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page, from 1. */
  page: number;
  /** Number of pages. */
  count: number;
  onChange: (page: number) => void;
  /** Accessible name of the navigation. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  /** Spoken name of a page button, e.g. `(p) => `Page ${p}``. */
  pageLabel?: (page: number) => string;
  ref?: Ref<HTMLElement>;
}

/** First, last, the current page and its neighbours; gaps elsewhere. */
function pages(page: number, count: number): (number | 'gap')[] {
  const out: (number | 'gap')[] = [];
  for (let p = 1; p <= count; p++) {
    if (count <= 7 || p === 1 || p === count || Math.abs(p - page) <= 1) out.push(p);
    else if (out[out.length - 1] !== 'gap') out.push('gap');
  }
  return out;
}

/**
 * A row of worn pebbles with numerals carved into them; the current page holds light in its
 * carving. Carved arrows step back and forth.
 */
export function Pagination({
  page,
  count,
  onChange,
  label = 'Pages',
  previousLabel = 'Previous page',
  nextLabel = 'Next page',
  pageLabel = (p) => `Page ${p}`,
  className,
  ...props
}: PaginationProps) {
  const pebble = (key: string, content: ReactNode, to: number, name: string, current = false) => (
    <li key={key}>
      <button
        type="button"
        className="ma-pagination__pebble"
        aria-label={name}
        aria-current={current ? 'page' : undefined}
        disabled={to < 1 || to > count}
        onClick={() => onChange(to)}
      >
        <Piece seed={`page:${key}`} shape="pebble" depth={current ? 'md' : 'sm'} />
        <span className="ma-pagination__mark">{content}</span>
      </button>
    </li>
  );
  return (
    <nav {...props} aria-label={label} className={cx('ma-pagination', className)}>
      <ol className="ma-pagination__row">
        {pebble('prev', <ChevronLeftSign />, page - 1, previousLabel)}
        {pages(page, count).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap${i}`} className="ma-pagination__gap" aria-hidden="true">
              <span />
              <span />
              <span />
            </li>
          ) : (
            pebble(String(p), p, p, pageLabel(p), p === page)
          ),
        )}
        {pebble('next', <ChevronRightSign />, page + 1, nextLabel)}
      </ol>
    </nav>
  );
}
