import type { ElementType, HTMLAttributes, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface PlateProps extends HTMLAttributes<HTMLElement> {
  as?: 'section' | 'article' | 'div' | 'aside';
  /** Shapes the slab. */
  seed: string;
  /** A rule cut a finger's width inside the rim. */
  ruled?: boolean;
  /** A thinner slab with tighter padding. */
  compact?: boolean;
  ref?: Ref<HTMLElement>;
}

/** A thick slab of the material laid on the surface: the card of Materia. */
export function Plate({
  as = 'section',
  seed,
  ruled = true,
  compact = false,
  className,
  children,
  ...props
}: PlateProps) {
  // A union of intrinsic tags makes TS intersect their ref types; every option is an HTMLElement.
  const Tag = as as ElementType;
  return (
    <Tag {...props} className={cx('ma-plate', compact && 'ma-plate--compact', className)}>
      <Piece seed={seed} aspect={2.2} rough={0.35} depth={compact ? 'md' : 'lg'} />
      {ruled && <span className="ma-plate__rule" aria-hidden="true" />}
      {children}
    </Tag>
  );
}
