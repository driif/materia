import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';

export interface InscriptionProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level, h1–h4. */
  level?: 1 | 2 | 3 | 4;
  /** Letter size; follows the level unless set. */
  size?: 'xl' | 'lg' | 'md' | 'sm';
  /** Small capitals cut above the heading. */
  kicker?: ReactNode;
  /** Crystal light rises inside the cut letters (embers in oak), for the one title that matters. */
  lit?: boolean;
  ref?: Ref<HTMLHeadingElement>;
}

const SIZE = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'sm' } as const;

/** A heading cut into marble or burned into oak, with an optional carved kicker above it. */
export function Inscription({ level = 2, size, kicker, lit = false, className, ...props }: InscriptionProps) {
  const Tag = `h${level}` as const;
  const heading = (
    <Tag
      {...props}
      className={cx('ma-inscription', `ma-inscription--${size ?? SIZE[level]}`, lit && 'ma-inscription--lit', className)}
    />
  );
  if (!kicker) return heading;
  return (
    <hgroup className="ma-inscription-group">
      <p className="ma-carved ma-inscription-group__kicker">{kicker}</p>
      {heading}
    </hgroup>
  );
}
