import { type HTMLAttributes, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random } from '../../core/geometry';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  /** What is set at the centre of the rule: a crystal, or a rune whose groove holds light. */
  ornament?: 'gem' | 'rune';
  /** Picks the gem's cut and the rune. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

/** A rule cut across the surface, with a crystal or a rune set at its centre. */
export function Divider({ ornament = 'gem', seed = 'divider', className, ...props }: DividerProps) {
  const rune = useMemo(() => RUNES[Math.floor(random(seed)() * RUNES.length)], [seed]);
  return (
    <div {...props} role="separator" className={cx('ma-divider', className)}>
      <span className="ma-divider__groove" />
      {ornament === 'gem' ? (
        <span className="ma-divider__setting">
          <span className="ma-divider__socket">
            <Piece seed={`${seed}:socket`} shape="pebble" sunken rough={0.6} />
          </span>
          <span className="ma-divider__gem">
            <Piece seed={`${seed}:gem`} shape="pebble" depth="sm" />
          </span>
        </span>
      ) : (
        <svg className="ma-divider__rune" viewBox="0 0 10 16" aria-hidden="true">
          <path className="ma-divider__rune-groove" d={rune} />
          <path className="ma-divider__rune-fire" d={rune} />
        </svg>
      )}
      <span className="ma-divider__groove" />
    </div>
  );
}
