import type { HTMLAttributes, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface SealProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `stone`: plain. `awake`: a turquoise crystal set beside the letters (ember in oak).
   * `rare`: amethyst (garnet in oak). `danger`: a red stone.
   */
  tone?: 'stone' | 'awake' | 'rare' | 'danger';
  /** Shapes the stone; defaults to the text. */
  seed?: string;
  ref?: Ref<HTMLSpanElement>;
}

/** A small cut stone inlaid in the surface, its status or count cut into it. */
export function Seal({ tone = 'stone', seed, className, children, ...props }: SealProps) {
  const cut = seed ?? `seal:${String(children)}`;
  return (
    <span {...props} className={cx('ma-seal', `ma-seal--${tone}`, className)}>
      <span className="ma-seal__socket">
        <Piece seed={cut} sunken aspect={2.6} rough={0.7} />
      </span>
      <Piece seed={cut} depth="sm" aspect={2.6} rough={0.7} />
      {tone !== 'stone' && (
        <span className="ma-seal__gem">
          <Piece seed={`${cut}:gem`} shape="pebble" depth="sm" />
        </span>
      )}
      <span className="ma-seal__label">{children}</span>
    </span>
  );
}
