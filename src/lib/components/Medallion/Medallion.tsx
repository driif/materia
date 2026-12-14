import type { HTMLAttributes, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface MedallionProps extends HTMLAttributes<HTMLSpanElement> {
  /** Whose medallion it is: the accessible name, and the initials when there is no portrait. */
  name: string;
  /** Portrait inlaid in the disc. */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  /** A crystal set in the rim: `awake` (present), `rare`, `danger`. */
  status?: 'awake' | 'rare' | 'danger';
  /** Spoken after the name, e.g. "online". */
  statusLabel?: string;
  /** Shapes the disc; defaults to the name. */
  seed?: string;
  ref?: Ref<HTMLSpanElement>;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

/** A worn stone disc with initials carved into it or a portrait inlaid, and an optional status crystal. */
export function Medallion({
  name,
  src,
  size = 'md',
  status,
  statusLabel,
  seed,
  className,
  ...props
}: MedallionProps) {
  const cut = seed ?? `medallion:${name}`;
  return (
    <span
      role="img"
      aria-label={statusLabel ? `${name}, ${statusLabel}` : name}
      {...props}
      className={cx('ma-medallion', `ma-medallion--${size}`, className)}
    >
      <Piece seed={cut} shape="pebble" depth={size === 'sm' ? 'sm' : 'md'} rough={0.6} />
      {size !== 'sm' && (
        <svg className="ma-medallion__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="41" />
        </svg>
      )}
      {src ? (
        <span className="ma-medallion__portrait">
          <Piece seed={`${cut}:bed`} shape="pebble" sunken rough={0.3} />
          <img src={src} alt="" />
        </span>
      ) : (
        <span className="ma-medallion__initials">{initials(name)}</span>
      )}
      {status && (
        <span className={`ma-medallion__setting ma-medallion__setting--${status}`}>
          <Piece seed={`${cut}:socket`} shape="pebble" sunken />
          <span className="ma-medallion__gem">
            <Piece seed={`${cut}:gem`} shape="pebble" depth="sm" />
          </span>
        </span>
      )}
    </span>
  );
}
