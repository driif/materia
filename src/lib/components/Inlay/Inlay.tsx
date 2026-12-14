import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface InlayProps extends HTMLAttributes<HTMLElement> {
  /** Image set into the slab. Pass `children` instead for drawn or live art. */
  src?: string;
  /** Text alternative of the image; empty for decoration. */
  alt?: string;
  /** Cut under the recess. */
  caption?: ReactNode;
  /** Width over height of the recess. */
  ratio?: number;
  /** Shapes the recess. */
  seed?: string;
  ref?: Ref<HTMLElement>;
}

/** An image set into a recess cut in the stone or wood, with a carved caption beneath. */
export function Inlay({ src, alt = '', caption, ratio = 4 / 3, seed = 'inlay', className, children, ...props }: InlayProps) {
  return (
    <figure {...props} className={cx('ma-inlay', className)}>
      <div className="ma-inlay__recess" style={{ aspectRatio: ratio }}>
        <Piece seed={seed} sunken aspect={ratio} rough={0.45} />
        <div className="ma-inlay__art">{src ? <img src={src} alt={alt} /> : children}</div>
      </div>
      {caption && <figcaption className="ma-carved ma-inlay__caption">{caption}</figcaption>}
    </figure>
  );
}
