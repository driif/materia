import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';

export interface EpigraphProps extends HTMLAttributes<HTMLElement> {
  /** Who said it. */
  author?: ReactNode;
  /** The work it comes from, set as a `<cite>`. */
  source?: ReactNode;
  /** URL of the source, for the blockquote's `cite`. */
  cite?: string;
  /** Open with a large carved initial instead of the quotation mark, for longer passages. */
  dropCap?: boolean;
  ref?: Ref<HTMLElement>;
}

/** A quotation cut into the surface: a deep quotation mark with light in its groove, and its attribution. */
export function Epigraph({ author, source, cite, dropCap = false, className, children, ...props }: EpigraphProps) {
  return (
    <figure {...props} className={cx('ma-epigraph', dropCap && 'ma-epigraph--drop', className)}>
      {!dropCap && (
        <span className="ma-epigraph__mark" aria-hidden="true">
          “
        </span>
      )}
      <blockquote className="ma-epigraph__quote" cite={cite}>
        {children}
      </blockquote>
      {(author || source) && (
        <figcaption className="ma-epigraph__by">
          {author}
          {author && source && ', '}
          {source && <cite>{source}</cite>}
        </figcaption>
      )}
    </figure>
  );
}
