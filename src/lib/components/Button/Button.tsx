import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * `awake`: a crystal fracture that breathes light, for the one main action.
   * `stone`: plain stone, its crack lights only under the hand. `rare`: amethyst (garnet in oak).
   * `danger`: a red fault line, for destructive actions.
   */
  variant?: 'awake' | 'stone' | 'rare' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Icon carved before the label. */
  icon?: ReactNode;
  /** Shapes the stone; defaults to the label, so two equal buttons look alike. */
  seed?: string;
  ref?: Ref<HTMLButtonElement>;
}

const ASPECT = { sm: 3.2, md: 3.4, lg: 3.8 };

export function Button({
  variant = 'stone',
  size = 'md',
  icon,
  seed,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      {...props}
      className={cx('ma-button', `ma-button--${variant}`, `ma-button--${size}`, className)}
    >
      <Piece
        seed={seed ?? `button:${String(children)}`}
        aspect={ASPECT[size]}
        depth={size === 'sm' ? 'sm' : 'md'}
        fractures={variant === 'stone' ? 1 : 2}
        reach={0.9}
      />
      {icon && <span className="ma-button__icon">{icon}</span>}
      <span className="ma-button__label">{children}</span>
    </button>
  );
}
