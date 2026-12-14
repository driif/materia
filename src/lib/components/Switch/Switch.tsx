import { type CSSProperties, type InputHTMLAttributes, type ReactNode, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random, silhouette } from '../../core/geometry';
import { Piece } from '../../core/Piece';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'role'> {
  /** Carved beside the track. */
  label: ReactNode;
  onChange?: (checked: boolean) => void;
  /** Shapes the track, its vein and the lever; defaults to the label. */
  seed?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * A stone lever in a track cut into the surface. Switched on, the lever slides across and a
 * crystal vein in the floor of the track lights up.
 */
export function Switch({ label, onChange, seed, className, style, ...props }: SwitchProps) {
  const key = seed ?? `switch:${String(label)}`;
  const { cut, vein } = useMemo(() => ({ cut: silhouette(key, 2.3, 0.7).clip, vein: veinPath(key) }), [key]);
  return (
    <label className={cx('ma-switch', className)} style={style}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        className="ma-switch__input"
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="ma-switch__track" style={{ '--_cut': cut } as CSSProperties} aria-hidden="true">
        <Piece seed={key} sunken aspect={2.3} rough={0.7} depth="sm" />
        <svg className="ma-switch__vein" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="ma-switch__vein-spill" d={vein} filter="url(#ma-crack-spill)" />
          <path className="ma-switch__vein-light" d={vein} filter="url(#ma-crack-glow)" />
          <path className="ma-switch__vein-split" d={vein} />
          <path className="ma-switch__vein-core" d={vein} />
        </svg>
        <span className="ma-switch__lever">
          <Piece seed={`${key}:lever`} aspect={0.9} rough={1.1} depth="sm" />
          <svg className="ma-switch__grip" viewBox="0 0 10 10">
            <path d="M3.6 2.6v4.8M6.4 2.6v4.8" />
          </svg>
        </span>
      </span>
      <span className="ma-switch__label">{label}</span>
    </label>
  );
}

/** A thin vein of crystal running the length of the track floor. */
function veinPath(seed: string) {
  const r = random(`${seed}:vein`);
  const y = () => (43 + r() * 14).toFixed(1);
  let d = `M-2 ${y()}`;
  for (let x = 4 + r() * 5; x < 100; x += 4 + r() * 6) d += ` L${x.toFixed(1)} ${y()}`;
  return `${d} L102 ${y()}`;
}
