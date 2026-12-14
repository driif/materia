import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { ChevronDownSign } from '../../core/icons';
import { Piece } from '../../core/Piece';
import { Button } from '../Button/Button';

export interface MenuItem {
  id: string;
  label: ReactNode;
  onSelect: () => void;
}

export interface MenuProps {
  /** What the trigger stone says. */
  label: ReactNode;
  items: MenuItem[];
}

const GAP = 8;

/**
 * A stone tablet that opens a slab of carved entries below it. Arrows, Home and End move between
 * entries, Enter picks one, Escape or a click elsewhere puts the slab away.
 */
export function Menu({ label, items }: MenuProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const focusLast = useRef(false);
  const [open, setOpen] = useState(false);
  const entries = () => [...(menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const place = () => {
      const t = trigger.current?.getBoundingClientRect();
      if (!t) return;
      const m = el.getBoundingClientRect();
      const below = t.bottom + GAP + m.height <= innerHeight || t.top - GAP - m.height < 0;
      el.style.left = `${Math.max(8, Math.min(t.left, innerWidth - m.width - 8))}px`;
      el.style.top = `${below ? t.bottom + GAP : t.top - GAP - m.height}px`;
    };
    const onToggle = (event: Event) => {
      const opened = (event as ToggleEvent).newState === 'open';
      setOpen(opened);
      if (!opened) return;
      place();
      const all = entries();
      (focusLast.current ? all[all.length - 1] : all[0])?.focus();
      focusLast.current = false;
    };
    el.addEventListener('toggle', onToggle);
    return () => el.removeEventListener('toggle', onToggle);
  }, []);

  const onTriggerKey = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    focusLast.current = event.key === 'ArrowUp';
    menu.current?.showPopover();
  };
  const onMenuKey = (event: KeyboardEvent) => {
    const all = entries();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    const to = {
      ArrowDown: (at + 1) % all.length,
      ArrowUp: (at - 1 + all.length) % all.length,
      Home: 0,
      End: all.length - 1,
    }[event.key];
    if (event.key === 'Tab') menu.current?.hidePopover();
    if (to === undefined) return;
    event.preventDefault();
    all[to]?.focus();
  };

  return (
    <span className="ma-menu-anchor">
      <Button
        ref={trigger}
        popoverTarget={`${id}-menu`}
        aria-haspopup="menu"
        aria-expanded={open}
        seed={`menu:${id}`}
        onKeyDown={onTriggerKey}
      >
        {label}
        <ChevronDownSign className="ma-menu__caret" />
      </Button>
      <div
        ref={menu}
        id={`${id}-menu`}
        popover="auto"
        role="menu"
        aria-label={typeof label === 'string' ? label : undefined}
        className="ma-menu"
        onKeyDown={onMenuKey}
      >
        <Piece seed={`menu:${id}`} aspect={0.9} rough={0.45} depth="md" fractures={1} reach={0.45} />
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            tabIndex={-1}
            className="ma-menu__item"
            onClick={() => {
              menu.current?.hidePopover();
              item.onSelect();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </span>
  );
}
