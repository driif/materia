import {
  createContext,
  type CSSProperties,
  type FieldsetHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  useContext,
  useId,
  useMemo,
} from 'react';
import { cx } from '../../core/cx';
import { pebble } from '../../core/geometry';
import { Piece } from '../../core/Piece';

interface Group {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
}

const RadioContext = createContext<Group | null>(null);

export interface RadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
  /** Carved above the sockets. */
  legend: ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  /** Form name of the radios; generated when omitted. */
  name?: string;
  ref?: Ref<HTMLFieldSetElement>;
}

/** A row of round sockets; the chosen one holds a polished gem lit from inside. */
export function RadioGroup({ legend, value, onChange, name, className, children, ...props }: RadioGroupProps) {
  const own = useId();
  const group = useMemo(() => ({ name: name ?? own, value, onChange }), [name, own, value, onChange]);
  return (
    <fieldset {...props} className={cx('ma-radio-group', className)}>
      <legend className="ma-radio-group__legend ma-carved">{legend}</legend>
      <RadioContext value={group}>{children}</RadioContext>
    </fieldset>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
  value: string;
  /** Carved beside the socket. */
  label: ReactNode;
  /** Shapes the socket and its gem; defaults to the value. */
  seed?: string;
  ref?: Ref<HTMLInputElement>;
}

export function Radio({ value, label, seed, className, style, ...props }: RadioProps) {
  const group = useContext(RadioContext);
  const key = seed ?? `radio:${value}`;
  const gem = useMemo(() => ({ '--_gem': pebble(`${key}:gem`, 1.4) }) as CSSProperties, [key]);
  return (
    <label className={cx('ma-radio', className)} style={style}>
      <input
        {...props}
        type="radio"
        className="ma-radio__input"
        name={group?.name}
        value={value}
        checked={group?.value === undefined ? undefined : group.value === value}
        onChange={() => group?.onChange?.(value)}
      />
      <span className="ma-radio__socket" aria-hidden="true">
        <Piece seed={key} shape="pebble" sunken depth="sm" />
        <span className="ma-radio__gem" style={gem} />
      </span>
      <span className="ma-radio__label">{label}</span>
    </label>
  );
}
