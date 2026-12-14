import { type HTMLAttributes, type Ref, useId, useState } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface GemRatingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  onChange?: (value: number) => void;
  /** Number of sockets. */
  max?: number;
  /** Accessible name of the group. */
  label?: string;
  /** Name of each choice and, read-only, of the whole row, e.g. `(n, max) => `${n} of ${max} stars``. */
  valueText?: (value: number, max: number) => string;
  /** Shows the rating without letting it change. */
  readOnly?: boolean;
  /** Shapes the sockets. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

type Point = [number, number];
const at = (r: number, deg: number): Point => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];

/**
 * A round brilliant seen from above: an octagonal table, star facets around it, kites out to
 * the girdle. Each facet is shaded by where it faces, with light entering from the top left and
 * leaving bright on the far side, as it does through a cut stone.
 */
const FACETS = (() => {
  const table = Array.from({ length: 8 }, (_, k) => at(21, k * 45 - 90));
  const star = Array.from({ length: 8 }, (_, k) => at(34, k * 45 - 67.5));
  const girdle = Array.from({ length: 16 }, (_, k) => at(46, k * 22.5 - 90));
  const facets: { points: Point[]; shade: number }[] = [];
  const add = (points: Point[], jitter: number) => {
    const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
    const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
    const facing = Math.atan2(cy, cx) - Math.atan2(1, 1);
    facets.push({ points, shade: 0.75 * Math.cos(facing) + jitter });
  };
  for (let k = 0; k < 8; k++) {
    const next = (k + 1) % 8;
    add([table[k], table[next], star[k]], k % 2 ? 0.25 : -0.2);
    add([table[k], star[(k + 7) % 8], girdle[2 * k], star[k]], k % 2 ? -0.3 : 0.1);
    add([star[k], girdle[2 * k], girdle[2 * k + 1]], 0.2);
    add([star[k], girdle[2 * k + 1], girdle[(2 * k + 2) % 16]], -0.25);
  }
  return { table, girdle, facets };
})();

const pts = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

function Gem() {
  return (
    <svg className="ma-gem-rating__gem" viewBox="-50 -50 100 100" aria-hidden="true">
      <polygon className="ma-gem-rating__body" points={pts(FACETS.girdle)} />
      {FACETS.facets.map((f) => (
        <polygon
          key={pts(f.points)}
          className="ma-gem-rating__facet"
          points={pts(f.points)}
          fill={f.shade > 0 ? '#fff' : '#000'}
          fillOpacity={Math.min(0.62, Math.abs(f.shade) * 0.6)}
        />
      ))}
      <polygon className="ma-gem-rating__table" points={pts(FACETS.table)} />
      <circle className="ma-gem-rating__fire" r="11" />
      <path className="ma-gem-rating__glint" d="M-17 -9L-9 -17L-6 -14L-14 -6Z" />
    </svg>
  );
}

/**
 * A row of sockets carved into the surface; the rating is told by the gems set in them, which
 * hold a rare light. A radio group; hovering previews a rating before it is set.
 */
export function GemRating({
  value,
  onChange,
  max = 5,
  label = 'Rating',
  valueText = (n, m) => `${n} of ${m}`,
  readOnly = false,
  seed = 'gem',
  className,
  onPointerLeave,
  ...props
}: GemRatingProps) {
  const name = useId();
  const [preview, setPreview] = useState<number>();
  const shown = readOnly ? value : (preview ?? value);
  const sockets = Array.from({ length: max }, (_, i) => i + 1);
  const socket = (n: number) => (
    <>
      <Piece seed={`${seed}:${n}`} shape="pebble" rough={0.7} sunken />
      {n <= shown && <Gem />}
    </>
  );

  if (readOnly) {
    return (
      <div {...props} className={cx('ma-gem-rating', className)} role="img" aria-label={`${label}: ${valueText(value, max)}`}>
        {sockets.map((n) => (
          <span key={n} className="ma-gem-rating__socket" data-set={n <= value || undefined}>
            {socket(n)}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div
      {...props}
      className={cx('ma-gem-rating', 'ma-gem-rating--live', className)}
      role="radiogroup"
      aria-label={label}
      data-preview={preview !== undefined || undefined}
      onPointerLeave={(event) => {
        setPreview(undefined);
        onPointerLeave?.(event);
      }}
    >
      {sockets.map((n) => (
        <label
          key={n}
          className="ma-gem-rating__socket"
          data-set={n <= value || undefined}
          data-shown={n <= shown || undefined}
          onPointerEnter={() => setPreview(n)}
        >
          <input
            type="radio"
            className="ma-visually-hidden"
            name={name}
            value={n}
            aria-label={valueText(n, max)}
            checked={value === n}
            onChange={() => onChange?.(n)}
          />
          {socket(n)}
        </label>
      ))}
    </div>
  );
}
