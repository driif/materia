import { type KeyboardEvent, type ToggleEvent, useId, useLayoutEffect, useRef, useState } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  /** Carved above the stone. */
  label: string;
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  /** Shown, faintly cut, while nothing is chosen. */
  placeholder?: string;
  disabled?: boolean;
  /** Shapes the stone and its list; defaults to the label. */
  seed?: string;
  className?: string;
}

/**
 * A stone selector: a raised slab showing the choice; it opens a thin slab of options. Arrow
 * keys, Home, End and typing a letter move through the options; Enter or Space chooses.
 */
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Choose…',
  disabled,
  seed,
  className,
}: SelectProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const slab = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const selected = options.findIndex((o) => o.value === value);
  const key = seed ?? `select:${label}`;
  const optionId = (i: number) => `${id}-option-${i}`;

  // The slab lives in the top layer, so it is placed against the stone by hand: below it, or
  // above when it would run off the screen.
  const place = () => {
    const at = button.current?.getBoundingClientRect();
    const list = slab.current;
    if (!at || !list) return;
    const height = list.offsetHeight;
    const below = !height || at.bottom + 8 + height <= innerHeight;
    list.style.left = `${at.left}px`;
    list.style.top = `${below ? at.bottom + 8 : Math.max(8, at.top - 8 - height)}px`;
    list.style.minWidth = `${at.width}px`;
  };

  useLayoutEffect(() => {
    if (!open) return;
    place();
    addEventListener('scroll', place, true);
    addEventListener('resize', place);
    return () => {
      removeEventListener('scroll', place, true);
      removeEventListener('resize', place);
    };
  }, [open]);

  const hide = () => {
    if (slab.current?.matches(':popover-open')) slab.current.hidePopover();
  };
  const choose = (i: number) => {
    if (options[i]) onChange(options[i].value);
    hide();
  };
  const show = (i: number) => {
    slab.current?.showPopover();
    setActive(i);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    // The popover state, not `open`: its toggle event arrives a task later than a fast key.
    const shown = slab.current?.matches(':popover-open') ?? false;
    const last = options.length - 1;
    const from = shown ? active : selected;
    const moves: Record<string, number> = {
      ArrowDown: shown ? Math.min(last, from + 1) : Math.max(0, from),
      ArrowUp: Math.max(0, shown ? from - 1 : from),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      if (shown) setActive(moves[event.key]);
      else show(moves[event.key]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (shown) choose(active);
      else show(Math.max(0, selected));
    } else if (event.key.length === 1 && /\S/.test(event.key)) {
      // Type-ahead: the next option starting with the letter, wrapping around.
      const letter = event.key.toLowerCase();
      const next = options
        .map((_, i) => (from + 1 + i) % options.length)
        .find((i) => options[i].label.toLowerCase().startsWith(letter));
      if (next === undefined) return;
      if (shown) setActive(next);
      else onChange(options[next].value);
    }
  };

  return (
    <div className={cx('ma-select', className)}>
      <span id={`${id}-label`} className="ma-select__label ma-carved">
        {label}
      </span>
      <button
        ref={button}
        type="button"
        role="combobox"
        className="ma-select__stone"
        disabled={disabled}
        popoverTarget={`${id}-slab`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
        onKeyDown={onKeyDown}
        // Keys are handled on keydown; Space would click the button again on release.
        onKeyUp={(event) => event.key === ' ' && event.preventDefault()}
        onBlur={hide}
      >
        <Piece seed={key} aspect={4.5} rough={0.6} fractures={1} reach={0.45} />
        <span id={`${id}-value`} className={cx('ma-select__value', selected < 0 && 'ma-select__value--empty')}>
          {selected >= 0 ? options[selected].label : placeholder}
        </span>
        <svg className="ma-select__chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </button>
      <div
        ref={slab}
        id={`${id}-slab`}
        popover="auto"
        className="ma-select__slab"
        onBeforeToggle={(event) => event.newState === 'open' && place()}
        onToggle={(event: ToggleEvent<HTMLDivElement>) => {
          const opened = event.newState === 'open';
          setOpen(opened);
          if (opened) setActive((a) => (a >= 0 ? a : Math.max(0, selected)));
          else setActive(-1);
        }}
        // Keep focus on the stone while an option is clicked.
        onMouseDown={(event) => event.preventDefault()}
      >
        <Piece seed={`${key}:list`} aspect={1.6} rough={0.5} depth="sm" />
        <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="ma-select__list">
          {options.map((o, i) => (
            <li
              key={o.value}
              id={optionId(i)}
              role="option"
              aria-selected={i === selected}
              data-active={i === active || undefined}
              className="ma-select__option"
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <svg className="ma-select__mark" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M5 1.5 8 5 5 8.5 2 5Z" />
              </svg>
              {o.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
