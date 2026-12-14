import { type CSSProperties, type InputHTMLAttributes, type Ref, useId, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random, silhouette } from '../../core/geometry';
import { Piece } from '../../core/Piece';

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'> {
  /** Carved above the groove. */
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Carved at the end of the groove and spoken, e.g. `(v) => `${v} kg``. */
  valueText?: (value: number) => string;
  /** Shapes the groove and the puck; defaults to the label. */
  seed?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * A stone puck in a groove cut into the surface; the groove behind it fills with crystal light.
 * A native range input underneath carries keyboard, pointer and screen reader.
 */
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  valueText = String,
  seed,
  className,
  style,
  id,
  ...props
}: SliderProps) {
  const own = useId();
  const inputId = id ?? own;
  const key = seed ?? `slider:${label}`;
  const { cut, vein } = useMemo(() => ({ cut: silhouette(key, 14, 0.5).clip, vein: veinPath(key) }), [key]);
  const share = max > min ? (Math.min(max, Math.max(min, value)) - min) / (max - min) : 0;
  return (
    <div className={cx('ma-slider', className)} style={{ ...style, '--_p': share } as CSSProperties}>
      <div className="ma-slider__head">
        <label htmlFor={inputId} className="ma-carved">
          {label}
        </label>
        <span className="ma-slider__value" aria-hidden="true">
          {valueText(value)}
        </span>
      </div>
      <div className="ma-slider__body">
        <span className="ma-slider__groove" style={{ '--_cut': cut } as CSSProperties} aria-hidden="true">
          <Piece seed={key} sunken aspect={14} rough={0.5} depth="sm" />
          <span className="ma-slider__pool" />
          <svg className="ma-slider__vein" {...VEIN}>
            <path className="ma-slider__vein-split" d={vein} />
          </svg>
          <svg className="ma-slider__vein ma-slider__vein--lit" {...VEIN}>
            <path className="ma-slider__vein-spill" d={vein} filter="url(#ma-crack-spill)" />
            <path className="ma-slider__vein-light" d={vein} filter="url(#ma-crack-glow)" />
            <path className="ma-slider__vein-core" d={vein} />
          </svg>
        </span>
        <span className="ma-slider__puck" aria-hidden="true">
          <Piece seed={`${key}:puck`} shape="pebble" rough={1.2} depth="md" />
          <svg className="ma-slider__sign" viewBox="0 0 10 10">
            <path d="M5 2.2 7.6 5 5 7.8 2.4 5Z" />
          </svg>
        </span>
        <input
          {...props}
          id={inputId}
          type="range"
          className="ma-slider__input"
          min={min}
          max={max}
          value={value}
          aria-valuetext={valueText(value)}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
    </div>
  );
}

const VEIN = { viewBox: '0 0 100 100', preserveAspectRatio: 'none' } as const;

/** A crystal vein running along the floor of the groove. */
function veinPath(seed: string) {
  const r = random(`${seed}:vein`);
  const y = () => (40 + r() * 20).toFixed(1);
  let d = `M-1 ${y()}`;
  for (let x = 1 + r() * 2; x < 100; x += 1.5 + r() * 2.5) d += ` L${x.toFixed(1)} ${y()}`;
  return `${d} L101 ${y()}`;
}
