import { type HTMLAttributes, type ReactNode, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { random } from '../../core/geometry';
import { CheckSign } from '../../core/icons';
import { Piece } from '../../core/Piece';

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: ReactNode[];
  /** Index of the step in progress; the ones before it are done. */
  current: number;
  /** Accessible name of the list. */
  label?: string;
  /** Read after a finished step's name. */
  doneLabel?: string;
  ref?: Ref<HTMLOListElement>;
}

/** A vein of light along a groove: a jagged line across a 100×10 box. */
function vein(seed: string) {
  const r = random(seed);
  let d = 'M-2 5';
  for (let x = 8; x < 100; x += 7 + r() * 8) d += ` L${x.toFixed(1)} ${(3 + r() * 4).toFixed(1)}`;
  return `${d} L102 5`;
}

/**
 * Stones laid along a carved path. Light runs through the path behind finished steps; the stone
 * of the step in progress breathes.
 */
export function Stepper({ steps, current, label = 'Progress', doneLabel = 'completed', className, ...props }: StepperProps) {
  const veins = useMemo(() => steps.map((_, i) => vein(`path:${i}`)), [steps]);
  return (
    <ol {...props} aria-label={label} className={cx('ma-stepper', className)}>
      {steps.map((step, i) => {
        const done = i < current;
        return (
          <li
            key={i}
            className="ma-stepper__step"
            data-state={done ? 'done' : i === current ? 'current' : 'ahead'}
            aria-current={i === current ? 'step' : undefined}
          >
            <span className="ma-stepper__stop">
              <span className="ma-stepper__stone">
                <Piece seed={`stop:${i}`} shape="pebble" depth={i === current ? 'md' : 'sm'} />
                <span className="ma-stepper__mark" aria-hidden="true">
                  {done ? <CheckSign /> : i + 1}
                </span>
              </span>
              <span className="ma-stepper__label">
                {step}
                {done && <span className="ma-visually-hidden">, {doneLabel}</span>}
              </span>
            </span>
            {i < steps.length - 1 && (
              <span className="ma-stepper__path" data-lit={done || undefined} aria-hidden="true">
                <Piece seed={`path:${i}`} sunken aspect={10} rough={0.3} />
                <svg className="ma-stepper__vein" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path className="ma-stepper__spill" d={veins[i]} filter="url(#ma-crack-spill)" />
                  <path className="ma-stepper__light" d={veins[i]} filter="url(#ma-crack-glow)" />
                  <path className="ma-stepper__core" d={veins[i]} />
                </svg>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
