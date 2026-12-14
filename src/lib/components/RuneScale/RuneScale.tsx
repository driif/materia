import { type CSSProperties, type HTMLAttributes, type PointerEvent, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random } from '../../core/geometry';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';

export interface RuneScaleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  onChange: (value: number) => void;
  /** Number of stones; each is one step. */
  max?: number;
  /** Accessible name of the slider. */
  label?: string;
  /** Spoken value, e.g. `(v, max) => `${v} of ${max} runes lit``. */
  valueText?: (value: number, max: number) => string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * A row of standing stones, one rune carved into each; the lit ones burn from inside the carving.
 * A slider: arrows, Home and End, or drag along the row.
 */
export function RuneScale({
  value,
  onChange,
  max = 16,
  label = 'Intensity',
  valueText = (v, m) => `${v} of ${m}`,
  className,
  ...props
}: RuneScaleProps) {
  const rises = useMemo(() => Array.from({ length: max }, (_, i) => 0.86 + random(`rune:${i}`)() * 0.22), [max]);
  const set = (v: number) => onChange(Math.max(0, Math.min(max, v)));
  const fromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    set(Math.ceil(((event.clientX - box.left) / box.width) * max));
  };
  return (
    <div
      {...props}
      className={cx('ma-rune-scale', className)}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText(value, max)}
      onKeyDown={(event) => {
        const next = {
          ArrowRight: value + 1,
          ArrowUp: value + 1,
          ArrowLeft: value - 1,
          ArrowDown: value - 1,
          Home: 0,
          End: max,
          PageUp: value + 4,
          PageDown: value - 4,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        set(next);
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        fromPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) fromPointer(event);
      }}
    >
      {rises.map((rise, i) => (
        <span
          key={RUNES[i % RUNES.length] + i}
          className="ma-rune-scale__stone"
          data-lit={i < value || undefined}
          data-crest={i === value - 1 || undefined}
          style={{ '--_rise': rise } as CSSProperties}
        >
          <Piece seed={`rune:${i}`} aspect={0.5} rough={0.9} depth="sm" fractures={1} reach={0.5} />
          <svg className="ma-rune-scale__glyph" viewBox="0 0 10 16" aria-hidden="true">
            <path className="ma-rune-scale__groove" d={RUNES[i % RUNES.length]} />
            <path className="ma-rune-scale__fire" d={RUNES[i % RUNES.length]} />
          </svg>
        </span>
      ))}
    </div>
  );
}
