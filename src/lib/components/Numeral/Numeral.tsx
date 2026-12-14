import { type HTMLAttributes, type Ref, useLayoutEffect, useRef, useState } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface NumeralProps extends HTMLAttributes<HTMLElement> {
  value: number;
  /** Carved under the number: what it counts. */
  caption: string;
  /** Change since the last reading; its sign picks the carved arrow and its light. */
  delta?: number;
  format?: (value: number) => string;
  formatDelta?: (delta: number) => string;
  /** Shapes the plate. */
  seed?: string;
  ref?: Ref<HTMLElement>;
}

const DURATION = 1100;

/**
 * A stat readout: a large number carved into a small plate, with a carved caption and an
 * optional change. A new value counts up with light running through the carving, unless the
 * reader prefers reduced motion.
 */
export function Numeral({
  value,
  caption,
  delta,
  format = (n) => Math.round(n).toLocaleString('en-US'),
  formatDelta = (d) => `${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d).toLocaleString('en-US')}`,
  seed,
  className,
  ...props
}: NumeralProps) {
  const [shown, setShown] = useState(value);
  const [counting, setCounting] = useState(false);
  // The number on the plate right now, where the next count starts from.
  const from = useRef(0);

  // A layout effect, so the count starts before the first paint instead of flashing the end value.
  useLayoutEffect(() => {
    const start = from.current;
    if (start === value || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = value;
      setShown(value);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - began) / DURATION);
      from.current = start + (value - start) * (1 - (1 - t) ** 3);
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
      else setCounting(false);
    };
    setShown(start);
    setCounting(true);
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      setCounting(false);
    };
  }, [value]);

  const trend = delta === undefined ? undefined : delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  return (
    <figure {...props} className={cx('ma-numeral', className)} data-counting={counting || undefined}>
      <Piece seed={seed ?? `numeral:${caption}`} aspect={1.5} rough={0.6} fractures={1} reach={0.45} />
      <span className="ma-numeral__figure" aria-hidden="true">
        {format(shown)}
      </span>
      <span className="ma-visually-hidden">{format(value)}</span>
      <figcaption className="ma-numeral__caption">
        {caption}
        {delta !== undefined && (
          <span className="ma-numeral__delta" data-trend={trend}>
            {trend !== 'flat' && (
              <svg viewBox="0 0 10 10" aria-hidden="true">
                <path d={trend === 'up' ? 'M5 1.5L9 8.5H1z' : 'M5 8.5L9 1.5H1z'} />
              </svg>
            )}
            {formatDelta(delta)}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
