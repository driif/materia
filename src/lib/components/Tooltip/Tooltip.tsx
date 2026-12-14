import { cloneElement, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { Piece } from '../../core/Piece';

export interface TooltipProps {
  /** What the tag says. */
  content: ReactNode;
  /** One focusable element; it gets `aria-describedby` pointing at the tag. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

const GAP = 10;

/**
 * A small stone tag hung beside an element while it is hovered or focused. Rendered in the top
 * layer with `popover="manual"`; Escape takes it down.
 */
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const anchor = useRef<HTMLSpanElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const timer = useRef(0);
  const [open, setOpen] = useState(false);

  const show = (delay: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    const el = tag.current;
    const at = anchor.current;
    if (!open || !el || !at) return;
    el.showPopover();
    const a = at.getBoundingClientRect();
    const t = el.getBoundingClientRect();
    const above = a.top - t.height - GAP >= 0;
    const left = Math.min(Math.max(8, a.left + a.width / 2 - t.width / 2), innerWidth - t.width - 8);
    el.style.left = `${left}px`;
    el.style.top = `${above ? a.top - t.height - GAP : a.bottom + GAP}px`;
    el.dataset.side = above ? 'top' : 'bottom';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    addEventListener('scroll', hide, { passive: true });
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('scroll', hide);
      el.hidePopover();
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span
      ref={anchor}
      className="ma-tooltip-anchor"
      onPointerEnter={() => show(250)}
      onPointerLeave={hide}
      onFocus={() => show(0)}
      onBlur={hide}
    >
      {cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
      })}
      <span ref={tag} id={id} role="tooltip" popover="manual" className="ma-tooltip">
        <Piece seed={`tag:${id}`} aspect={3} rough={0.7} depth="sm" fractures={1} reach={0.35} />
        <span className="ma-tooltip__hole" aria-hidden="true" />
        <span className="ma-tooltip__text">{content}</span>
      </span>
    </span>
  );
}
