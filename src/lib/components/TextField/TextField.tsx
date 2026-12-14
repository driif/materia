import {
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
  useId,
  useMemo,
} from 'react';
import { cx } from '../../core/cx';
import { random, silhouette } from '../../core/geometry';
import { Piece } from '../../core/Piece';

interface FieldOwnProps {
  /** Carved above the groove. */
  label: string;
  /** Carved under the groove. */
  hint?: ReactNode;
  /** Replaces the hint; the groove's seam glows red. */
  error?: ReactNode;
  /** Shapes the groove; defaults to the label. */
  seed?: string;
}

export type TextFieldProps = FieldOwnProps &
  (
    | ({ multiline?: false; ref?: Ref<HTMLInputElement> } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true; ref?: Ref<HTMLTextAreaElement> } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

const SEAM = { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': true } as const;

/** Light does not come through the seam evenly: a few bright leaks over a dim line. */
function seepMask(seed: string) {
  const r = random(`${seed}:seep`);
  const leaks = Array.from({ length: 5 }, (_, i) => {
    const x = (i + r()) * 20;
    const y = r() < 0.5 ? 0 : 100;
    return `radial-gradient(${14 + r() * 16}% 120% at ${x.toFixed(1)}% ${y}%, #000, transparent)`;
  });
  return [...leaks, 'linear-gradient(rgb(0 0 0 / 0.25), rgb(0 0 0 / 0.25))'].join(', ');
}

/**
 * A field chiseled into the surface. Typed text sits in the groove like inlay; on focus light
 * seeps in along the cut edges.
 */
export function TextField({ label, hint, error, seed, multiline, className, style, id, ...props }: TextFieldProps) {
  const own = useId();
  const inputId = id ?? own;
  const noteId = `${inputId}-note`;
  const note = error ?? hint;
  const key = seed ?? `field:${label}`;
  const aspect = multiline ? 2.6 : 7;
  const cut = useMemo(() => silhouette(key, aspect, 0.4), [key, aspect]);
  const seep = useMemo(() => seepMask(key), [key]);
  const outline = cut.points.join(' ');
  const control = {
    id: inputId,
    className: 'ma-field__input',
    'aria-invalid': error != null || undefined,
    'aria-describedby': note ? noteId : undefined,
  };
  return (
    <div className={cx('ma-field', multiline && 'ma-field--multiline', error != null && 'ma-field--error', className)} style={style}>
      <label htmlFor={inputId} className="ma-field__label ma-carved">
        {label}
      </label>
      <div className="ma-field__groove" style={{ '--_cut': cut.clip, '--_seep': seep } as CSSProperties}>
        <Piece seed={key} sunken aspect={aspect} rough={0.4} />
        <svg className="ma-field__seam ma-field__seam--seep" {...SEAM}>
          <polygon className="ma-field__seam-spill" points={outline} filter="url(#ma-crack-spill)" />
          <polygon className="ma-field__seam-light" points={outline} filter="url(#ma-crack-glow)" />
        </svg>
        <svg className="ma-field__seam" {...SEAM}>
          <polygon className="ma-field__seam-edge" points={outline} />
        </svg>
        {multiline ? (
          <textarea {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...control} />
        ) : (
          <input {...(props as InputHTMLAttributes<HTMLInputElement>)} {...control} />
        )}
      </div>
      {note && (
        <p id={noteId} className="ma-field__note">
          {error && (
            <svg className="ma-field__fault" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6.6 1 4.4 5.2l2.6.9L5 11" />
            </svg>
          )}
          {note}
        </p>
      )}
    </div>
  );
}
