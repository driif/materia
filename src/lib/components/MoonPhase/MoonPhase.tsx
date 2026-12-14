import { type CSSProperties, type HTMLAttributes, type Ref, useId, useMemo } from 'react';
import { cx } from '../../core/cx';
import { cracks, cutFrom, pebble } from '../../core/geometry';
import { Piece } from '../../core/Piece';

export const PHASE_NAMES = [
  'New moon',
  'Waxing crescent',
  'First quarter',
  'Waxing gibbous',
  'Full moon',
  'Waning gibbous',
  'Last quarter',
  'Waning crescent',
] as const;

export interface MoonPhaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** 0–1 through the lunar month: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter. */
  phase: number;
  /** When given, a row of the eight phases is cut below the disc to pick from. */
  onChange?: (phase: number) => void;
  /** Accessible name of the disc and the row. */
  label?: string;
  /** Names of the eight phases, from new moon on. */
  names?: readonly string[];
  /** Shapes the stones. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

/** The lit part of a disc of radius 50 at `phase`: limb on the lit side, back along the terminator. */
function litPath(phase: number) {
  const p = ((phase % 1) + 1) % 1;
  const rx = Math.abs(Math.cos(2 * Math.PI * p)) * 50;
  const waxing = p < 0.5;
  const crescent = p < 0.25 || p > 0.75;
  return `M50 0A50 50 0 0 ${waxing ? 1 : 0} 50 100A${rx.toFixed(2)} 50 0 0 ${waxing === crescent ? 0 : 1} 50 0Z`;
}

/** A soft-edged CSS mask of `d`, so the terminator diffuses the way light does inside stone. */
function mask(d: string, blur: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><filter id='b' x='-30%' y='-30%' width='160%' height='160%'><feGaussianBlur stdDeviation='${blur}'/></filter><path fill-rule='evenodd' d='${d}' filter='url(#b)'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function Moon({ phase, seed, small }: { phase: number; seed: string; small?: boolean }) {
  const rough = small ? 0.5 : 0.3;
  const veins = useMemo(() => cracks(`${seed}:veins`, small ? 1 : 3, small ? 0.6 : 0.9), [seed, small]);
  const stone = useMemo(() => {
    const from = cutFrom(seed);
    return { '--tx': from.x, '--ty': from.y } as CSSProperties;
  }, [seed]);
  // Each layer is clipped on its own: a clipped wrapper would isolate them from the stone they blend into.
  const clipPath = useMemo(() => pebble(seed, rough), [seed, rough]);
  const blur = small ? 2.5 : 3;
  const lit = { clipPath, maskImage: mask(litPath(phase), blur) };
  const dark = { clipPath, maskImage: mask(`M-30 -30H130V130H-30Z${litPath(phase)}`, blur) };
  const lines = (layer: string) => veins.map((d) => <path key={d} className={`ma-fractures__${layer}`} d={d} />);
  return (
    <span className="ma-moon" aria-hidden="true">
      <Piece seed={seed} shape="pebble" rough={rough} depth={small ? 'sm' : 'lg'} />
      <span className="ma-moon__stone" style={stone}>
        <span className="ma-moon__night" style={dark} />
        <span className="ma-moon__light" style={lit} />
        <svg className="ma-fractures" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ clipPath }}>
          {lines('split')}
        </svg>
        <span className="ma-moon__veins" style={lit}>
          <svg className="ma-fractures" viewBox="0 0 100 100" preserveAspectRatio="none">
            {lines('light')}
            {lines('core')}
          </svg>
        </span>
      </span>
    </span>
  );
}

/**
 * A disc of stone lit from inside by crystal light in the shape of a lunar phase. With
 * `onChange`, the eight phases sit below it as a radio group.
 */
export function MoonPhase({
  phase,
  onChange,
  label = 'Lunar phase',
  names = PHASE_NAMES,
  seed = 'moon',
  className,
  ...props
}: MoonPhaseProps) {
  const group = useId();
  const nearest = Math.round((((phase % 1) + 1) % 1) * 8) % 8;
  return (
    <div {...props} className={cx('ma-moon-phase', className)}>
      <span className="ma-moon-phase__disc" role="img" aria-label={`${label}: ${names[nearest]}`}>
        <Moon phase={phase} seed={seed} />
      </span>
      {onChange && (
        <div className="ma-moon-phase__picks" role="radiogroup" aria-label={label}>
          {names.map((name, i) => (
            <label key={name} className="ma-moon-phase__pick" title={name}>
              <input
                type="radio"
                className="ma-visually-hidden"
                name={group}
                aria-label={name}
                checked={nearest === i}
                onChange={() => onChange(i / 8)}
              />
              <Moon phase={i / 8} seed={`${seed}:${i}`} small />
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
