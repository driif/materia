import { type CSSProperties, type HTMLAttributes, type PointerEvent, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface DialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Accessible name of the slider. */
  label?: string;
  /** Spoken value, e.g. `(v) => `${v} degrees``. */
  valueText?: (value: number) => string;
  /** Shapes the stones. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

const SWEEP = 270;
const NOTCH = 'M0 -39V-15';

/**
 * A stone knob set in a carved ring of ticks and numerals; the notch and the ticks it has passed
 * burn from inside. A slider: drag around the knob, arrows, Page keys, Home and End.
 */
export function Dial({
  value,
  onChange,
  min = 0,
  max = 10,
  step = 1,
  label = 'Dial',
  valueText = String,
  seed = 'dial',
  className,
  ...props
}: DialProps) {
  const span = max - min;
  const intervals = span / step > 40 ? 20 : Math.round(span / step);
  const scale = useMemo(() => {
    // Numerals on an even division of the scale, at most six spans of it.
    let every = Math.ceil(intervals / 6);
    while (intervals % every) every++;
    return Array.from({ length: intervals + 1 }, (_, i) => ({
      at: min + (span * i) / intervals,
      angle: -SWEEP / 2 + (SWEEP * i) / intervals,
      major: i % every === 0,
    }));
  }, [min, span, intervals]);
  const angle = -SWEEP / 2 + (SWEEP * (value - min)) / span;

  const set = (v: number) => onChange(Math.min(max, Math.max(min, min + Math.round((v - min) / step) * step)));
  const fromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const a = (Math.atan2(event.clientX - box.left - box.width / 2, box.top + box.height / 2 - event.clientY) * 180) / Math.PI;
    // Below the scale, hold the end the knob is already nearer to instead of jumping across.
    if (Math.abs(a) > SWEEP / 2) set(value - min > span / 2 ? max : min);
    else set(min + ((a + SWEEP / 2) / SWEEP) * span);
  };

  return (
    <div
      {...props}
      className={cx('ma-dial', className)}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText(value)}
      onKeyDown={(event) => {
        const page = Math.max(step, Math.round(span / 10 / step) * step);
        const next = {
          ArrowRight: value + step,
          ArrowUp: value + step,
          ArrowLeft: value - step,
          ArrowDown: value - step,
          PageUp: value + page,
          PageDown: value - page,
          Home: min,
          End: max,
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
      <Piece seed={`${seed}:plate`} shape="pebble" rough={0.3} depth="lg" fractures={2} reach={0.45} />
      <svg className="ma-dial__ticks" viewBox="-100 -100 200 200" aria-hidden="true">
        {scale.map((t) => (
          <line key={t.angle} y1={t.major ? -55 : -58} y2={-67} transform={`rotate(${t.angle})`} />
        ))}
      </svg>
      <svg className="ma-dial__fire" viewBox="-100 -100 200 200" aria-hidden="true">
        {scale
          .filter((t) => t.at <= value)
          .map((t) => (
            <line key={t.angle} y1={t.major ? -55 : -58} y2={-67} transform={`rotate(${t.angle})`} />
          ))}
      </svg>
      {scale
        .filter((t) => t.major)
        .map((t) => (
          <span
            key={t.angle}
            className="ma-dial__numeral"
            data-lit={t.at <= value || undefined}
            style={{ '--_a': `${t.angle}deg` } as CSSProperties}
            aria-hidden="true"
          >
            {Number(t.at.toFixed(2))}
          </span>
        ))}
      <span className="ma-dial__socket">
        <Piece seed={`${seed}:socket`} shape="pebble" rough={0.2} sunken />
      </span>
      <span className="ma-dial__knob">
        <Piece seed={`${seed}:knob`} shape="pebble" rough={0.5} depth="lg" />
        {/* The carving filter sits on an unrotated wrapper so its shadow keeps the light's side. */}
        <span className="ma-dial__notch">
          <svg viewBox="-50 -50 100 100" style={{ rotate: `${angle}deg` }} aria-hidden="true">
            <path d={NOTCH} />
          </svg>
        </span>
        <svg className="ma-dial__light" viewBox="-50 -50 100 100" style={{ rotate: `${angle}deg` }} aria-hidden="true">
          <path d={NOTCH} />
          <path className="ma-dial__core" d={NOTCH} />
        </svg>
      </span>
    </div>
  );
}
