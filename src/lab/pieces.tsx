import {
  type ButtonHTMLAttributes,
  type CSSProperties,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
} from 'react';
import { cracks, cutFrom, random, silhouette } from './geometry';
import { RUNES } from './runes';

type Cut = CSSProperties & Record<`--${string}`, string>;

export type Material = 'marble' | 'oak';
/** Which material the pieces are cut from; wood splits along its grain, stone anywhere. */
export const MaterialContext = createContext<Material>('marble');

function useCut(seed: string, aspect: number, rough = 1) {
  return useMemo(() => {
    const shape = silhouette(seed, aspect, rough);
    const from = cutFrom(seed);
    return { '--cut': shape.clip, '--tx': from.x, '--ty': from.y } as Cut;
  }, [seed, aspect, rough]);
}

function Fractures({ paths }: { paths: string[] }) {
  return (
    <svg className="m-fractures" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => (
        <g key={d}>
          <path className="m-fractures__spill" d={d} filter="url(#m-crack-spill)" />
          <path className="m-fractures__light" d={d} filter="url(#m-crack-glow)" />
          <path className="m-fractures__split" d={d} />
          <path className="m-fractures__core" d={d} />
        </g>
      ))}
    </svg>
  );
}

export interface StoneButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'awake' | 'dormant' | 'rare';
  /** Shapes the piece; defaults to the label, so equal labels look alike. */
  seed?: string;
  children: ReactNode;
}

export function StoneButton({ variant = 'dormant', seed, className, children, style, ...props }: StoneButtonProps) {
  const key = seed ?? String(children);
  const grain = useContext(MaterialContext) === 'oak';
  const cut = useCut(key, 3.4);
  const paths = useMemo(
    () => cracks(key, variant === 'dormant' ? 1 : 2, grain ? 1.4 : 0.9, grain),
    [key, variant, grain],
  );
  return (
    <button
      type="button"
      {...props}
      className={['m-stone', `m-stone--${variant}`, className].filter(Boolean).join(' ')}
      style={{ ...cut, ...style }}
    >
      <span className="m-piece" aria-hidden="true">
        <span className="m-piece__side" />
        <span className="m-piece__slab" />
      </span>
      <Fractures paths={paths} />
      <span className="m-stone__label">{children}</span>
    </button>
  );
}

export function Plate({ seed, children, className }: { seed: string; children: ReactNode; className?: string }) {
  const cut = useCut(seed, 2.2, 0.35);
  return (
    <section className={['m-plate', className].filter(Boolean).join(' ')} style={cut}>
      <span className="m-piece m-piece--plate" aria-hidden="true">
        <span className="m-piece__side" />
        <span className="m-piece__slab" />
      </span>
      <span className="m-plate__rule" aria-hidden="true" />
      {children}
    </section>
  );
}

export function RuneScale({
  value,
  onChange,
  max = 16,
  label = 'Intensity',
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  label?: string;
}) {
  const stones = useMemo(
    () =>
      Array.from({ length: max }, (_, i) => {
        const r = random(`rune:${i}`);
        return {
          rune: RUNES[i % RUNES.length],
          rise: 0.86 + r() * 0.22,
          cut: { ...silhouette(`rune:${i}`, 0.5, 0.9), from: cutFrom(`rune:${i}`) },
          crack: cracks(`rune:${i}`, 1, 0.5),
        };
      }),
    [max],
  );
  return (
    <div
      className="m-runes"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (step === undefined) return;
        e.preventDefault();
        onChange(Math.max(0, Math.min(max, value + step)));
      }}
    >
      {stones.map((s, i) => (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          key={s.rune}
          className="m-rune"
          data-lit={i < value || undefined}
          data-crest={i === value - 1 || undefined}
          onClick={() => onChange(i + 1 === value ? i : i + 1)}
          style={
            {
              '--cut': s.cut.clip,
              '--tx': s.cut.from.x,
              '--ty': s.cut.from.y,
              '--rise': String(s.rise),
            } as Cut
          }
        >
          <span className="m-piece" aria-hidden="true">
            <span className="m-piece__side" />
            <span className="m-piece__slab" />
          </span>
          <Fractures paths={s.crack} />
          <svg className="m-rune__glyph" viewBox="0 0 10 16" aria-hidden="true">
            <path className="m-rune__groove" d={s.rune} />
            <path className="m-rune__fire" d={s.rune} filter="url(#m-rune-glow)" />
          </svg>
        </button>
      ))}
    </div>
  );
}
