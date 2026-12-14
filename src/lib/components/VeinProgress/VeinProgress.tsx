import { type CSSProperties, type HTMLAttributes, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random, silhouette } from '../../core/geometry';
import { Piece } from '../../core/Piece';

export interface VeinProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Omit while the amount of work is unknown: light then runs along the vein. */
  value?: number;
  max?: number;
  /** Accessible name. */
  label?: string;
  /** Shapes the bar and the course of its vein. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

const ASPECT = 12;
const ROUGH = 0.55;

/** A vein's course in a 100×100 box: left rim to right rim, wandering about the middle, with spurs. */
function vein(seed: string) {
  const r = random(`${seed}:vein`);
  const main: [number, number][] = [[-1, 40 + r() * 20]];
  while (main[main.length - 1][0] < 100) {
    const [x, y] = main[main.length - 1];
    main.push([x + 2 + r() * 4, Math.max(22, Math.min(78, y + (r() - 0.5) * 22))]);
  }
  const path = (pts: [number, number][]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;
  const spurs = [0.22, 0.5, 0.78].map((at) => {
    let [x, y] = main[Math.round(at * (main.length - 1))];
    const down = y < 50 ? 1 : -1;
    const pts: [number, number][] = [[x, y]];
    for (let i = 0; i < 3; i++) {
      x += 1 + r() * 2.5;
      y += down * (6 + r() * 9);
      pts.push([x, Math.max(6, Math.min(94, y))]);
    }
    return path(pts);
  });
  return [path(main), ...spurs];
}

/**
 * A stone bar with a crystal vein through it. The filled part of the vein carries light, the
 * rest is a dark crack; without a value, light runs along it.
 */
export function VeinProgress({
  value,
  max = 100,
  label = 'Progress',
  seed = 'vein',
  className,
  style,
  ...props
}: VeinProgressProps) {
  const paths = useMemo(() => vein(seed), [seed]);
  const cut = useMemo(() => silhouette(seed, ASPECT, ROUGH).clip, [seed]);
  const done = value === undefined ? undefined : Math.max(0, Math.min(1, value / max));
  const lines = (layer: string) => (
    <svg className="ma-fractures" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} className={`ma-fractures__${layer}`} d={d} />
      ))}
    </svg>
  );
  return (
    <div
      {...props}
      className={cx('ma-vein', done === undefined && 'ma-vein--seeking', className)}
      style={{ '--_done': done ?? 0, ...style } as CSSProperties}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <Piece seed={seed} aspect={ASPECT} rough={ROUGH} depth="sm" />
      <span className="ma-vein__vein" style={{ clipPath: cut }}>
        <span className="ma-vein__crack">{lines('split')}</span>
        {/* Blurred after the fill is cut, so the front of the light fades into the stone. */}
        <span className="ma-vein__spill">
          <span className="ma-vein__fill">{lines('spill')}</span>
        </span>
        <span className="ma-vein__glow">
          <span className="ma-vein__fill">{lines('light')}</span>
        </span>
        <span className="ma-vein__fill">
          {lines('split')}
          {lines('core')}
        </span>
      </span>
    </div>
  );
}
