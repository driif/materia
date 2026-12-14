import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name; the button shows only its icon. */
  label: string;
  /** The sign carved into the pebble; it fills with light under the hand. */
  icon: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Light stays lit, as for a toggled-on tool. */
  lit?: boolean;
  seed?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** A worn pebble with a sign carved into it. */
export function IconButton({
  label,
  icon,
  size = 'md',
  lit = false,
  seed,
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      {...props}
      className={cx('ma-icon-button', `ma-icon-button--${size}`, lit && 'ma-icon-button--lit', className)}
    >
      <Piece seed={seed ?? `icon:${label}`} shape="pebble" depth={size === 'lg' ? 'md' : 'sm'} />
      <span className="ma-icon-button__sign">{icon}</span>
    </button>
  );
}
