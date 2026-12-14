import type { CSSProperties, InputHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  /** Carved beside the socket. */
  label: ReactNode;
  onChange?: (checked: boolean) => void;
  /** Shapes the socket; defaults to the label. */
  seed?: string;
  ref?: Ref<HTMLInputElement>;
}

/** A socket cut into the stone; checking it sets a crystal into the socket, and the crystal glows. */
export function Checkbox({ label, onChange, seed, className, style, ...props }: CheckboxProps) {
  return (
    <label className={cx('ma-check', className)} style={style}>
      <input
        {...props}
        type="checkbox"
        className="ma-check__input"
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="ma-check__socket" aria-hidden="true">
        <Piece seed={seed ?? `check:${String(label)}`} sunken aspect={1} rough={0.8} depth="sm" />
        <Crystal className="ma-check__crystal" />
      </span>
      <span className="ma-check__label">{label}</span>
    </label>
  );
}

/* An octagonal step-cut crystal seen from above; facets facing the light (top left) are brightest. */
const FACETS: [string, number][] = [
  ['7,2 17,2 14.5,7 9.5,7', 0.82],
  ['17,2 22,7 17,9.5 14.5,7', 0.5],
  ['22,7 22,17 17,14.5 17,9.5', 0.3],
  ['22,17 17,22 14.5,17 17,14.5', 0.08],
  ['17,22 7,22 9.5,17 14.5,17', 0.2],
  ['7,22 2,17 7,14.5 9.5,17', 0.45],
  ['2,17 2,7 7,9.5 7,14.5', 0.78],
  ['2,7 7,2 9.5,7 7,9.5', 1],
];

function Crystal({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      {FACETS.map(([points, light]) => (
        <polygon key={points} points={points} style={{ '--_l': light } as CSSProperties} />
      ))}
      <polygon className="ma-check__table" points="9.5,7 14.5,7 17,9.5 17,14.5 14.5,17 9.5,17 7,14.5 7,9.5" />
      <path className="ma-check__glint" d="M8.6 9.2 10.4 7.6" />
    </svg>
  );
}
