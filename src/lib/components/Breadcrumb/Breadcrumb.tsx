import { Fragment, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** From the root to the current page, which is the last item. */
  items: BreadcrumbItem[];
  /** Accessible name of the navigation. */
  label?: string;
  ref?: Ref<HTMLElement>;
}

/** A trail carved into the surface, small runes cut between its stops; the last one is lit. */
export function Breadcrumb({ items, label = 'Breadcrumb', className, ...props }: BreadcrumbProps) {
  return (
    <nav {...props} aria-label={label} className={cx('ma-breadcrumb', className)}>
      <Piece seed={`trail:${items.length}`} sunken aspect={7} rough={0.35} />
      <ol className="ma-breadcrumb__trail">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={i}>
              {i > 0 && (
                <li className="ma-breadcrumb__rune" aria-hidden="true">
                  <svg viewBox="0 0 10 16">
                    <path d={RUNES[(i * 7 + 2) % RUNES.length]} />
                  </svg>
                </li>
              )}
              <li className="ma-breadcrumb__stop">
                {last ? (
                  <span className="ma-breadcrumb__here" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <a className="ma-breadcrumb__link" href={item.href}>
                    {item.label}
                  </a>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
