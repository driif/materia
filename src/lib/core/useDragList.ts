import {
  type AnimationEvent,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

export type DragPlace = { container: string; index: number };

export type DragAnnouncement = {
  phase: 'lift' | 'move' | 'drop' | 'cancel';
  item: string;
  container: string;
  position: number;
  count: number;
};

type Geometry = {
  items: Map<string, DOMRect>;
  containers: Map<string, DOMRect>;
  /** Each container's own scroll position, since its contents move when it scrolls itself. */
  scrolls: Map<string, { x: number; y: number }>;
  lifted: DOMRect;
  /** Where the first item sits inside its container, to place an item in an empty one. */
  inset: { x: number; y: number };
  gap: number;
};

type Drag = {
  item: string;
  from: DragPlace;
  to: DragPlace;
  pointer: boolean;
  dx: number;
  dy: number;
  /** How far the origin container has scrolled since lift; the lifted item undoes it. */
  scroll: { x: number; y: number };
  geometry: Geometry;
};

type Options = {
  containers: { id: string; items: string[] }[];
  /** Every container is a single drop target (a socket): arrows cycle containers, no positions. */
  slots?: boolean;
  onDrop: (item: string, from: DragPlace, to: DragPlace) => void;
  announce: (announcement: DragAnnouncement) => string;
};

const isActivation = (event: KeyboardEvent) =>
  (event.key === ' ' || event.key === 'Enter') && !event.repeat;

/**
 * Pointer, touch and keyboard drag and drop between lists of item ids. Positions come from rects
 * measured at lift, offset by any scroll since; items move by transform only, so the DOM (and
 * focus) stays put until the drop.
 */
export function useDragList({ containers, slots = false, onDrop, announce }: Options) {
  const instructionsId = useId();
  const [drag, setDrag] = useState<Drag | null>(null);
  const [message, setMessage] = useState('');
  const dragRef = useRef<Drag | null>(null);
  const press = useRef<{ item: string; id: number; x: number; y: number } | null>(null);
  const settle = useRef<{ item: string; rect: DOMRect; focus: boolean; pointer: boolean } | null>(null);
  const [elements] = useState(() => ({
    items: new Map<string, HTMLElement>(),
    containers: new Map<string, HTMLElement>(),
    handles: new Map<string, HTMLElement>(),
  }));

  // After a drop or cancel the item lands where React put it: focus its handle and glide it
  // from where it was last seen (FLIP); CSS drops the glide under reduced motion.
  useLayoutEffect(() => {
    const landed = settle.current;
    if (!landed) return;
    settle.current = null;
    // A pointer drop keeps focus for keyboard follow-up, without drawing the keyboard focus ring.
    if (landed.focus) elements.handles.get(landed.item)?.focus({ focusVisible: !landed.pointer });
    const el = elements.items.get(landed.item);
    if (!el) return;
    el.removeAttribute('data-settling');
    const now = el.getBoundingClientRect();
    el.style.setProperty('--_settle-x', `${landed.rect.left - now.left}px`);
    el.style.setProperty('--_settle-y', `${landed.rect.top - now.top}px`);
    el.setAttribute('data-settling', '');
  });

  // A pointer held still while an ancestor scrolls still has to track the moving targets.
  const pointerDrag = drag?.pointer === true;
  // biome-ignore lint/correctness/useExhaustiveDependencies: follow reads the drag from refs.
  useEffect(() => {
    if (!pointerDrag) return;
    const onScroll = () => {
      const d = dragRef.current;
      const p = press.current;
      if (d && p) follow(d, p.x + d.dx, p.y + d.dy);
    };
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', onScroll, { capture: true });
  }, [pointerDrag]);

  const containerOf = (id: string) => containers.find((c) => c.id === id) ?? containers[0];

  function placeOf(item: string): DragPlace {
    const container = containers.find((c) => c.items.includes(item)) ?? containers[0];
    return { container: container.id, index: container.items.indexOf(item) };
  }

  function update(next: Drag | null) {
    dragRef.current = next;
    setDrag(next);
  }

  function say(phase: DragAnnouncement['phase'], d: Drag, place: DragPlace) {
    const { items } = containerOf(place.container);
    setMessage(
      announce({
        phase,
        item: d.item,
        container: place.container,
        position: place.index + 1,
        count: items.length + (place.container === d.from.container ? 0 : 1),
      }),
    );
  }

  function measure(item: string, from: DragPlace): Geometry {
    const rectsOf = (map: Map<string, HTMLElement>) =>
      new Map([...map].map(([id, el]) => [id, el.getBoundingClientRect()]));
    const items = rectsOf(elements.items);
    const boxes = rectsOf(elements.containers);
    const lifted = items.get(item) ?? new DOMRect();
    const first = items.get(containerOf(from.container).items[0]) ?? lifted;
    const box = boxes.get(from.container) ?? lifted;
    const list = elements.items.get(item)?.parentElement;
    return {
      items,
      containers: boxes,
      scrolls: new Map(
        [...elements.containers].map(([id, el]) => [id, { x: el.scrollLeft, y: el.scrollTop }]),
      ),
      lifted,
      inset: { x: first.left - box.left, y: first.top - box.top },
      gap: list ? Number.parseFloat(getComputedStyle(list).rowGap) || 0 : 0,
    };
  }

  function lift(item: string, pointer: boolean) {
    const from = placeOf(item);
    const d = {
      item,
      from,
      to: from,
      pointer,
      dx: 0,
      dy: 0,
      scroll: { x: 0, y: 0 },
      geometry: measure(item, from),
    };
    update(d);
    say('lift', d, from);
    return d;
  }

  function moveTo(d: Drag, to: DragPlace, dx = d.dx, dy = d.dy) {
    if (to.container !== d.to.container || to.index !== d.to.index) say('move', d, to);
    update({ ...d, to, dx, dy });
  }

  function finish(d: Drag) {
    press.current = null;
    const el = elements.items.get(d.item);
    const handle = elements.handles.get(d.item);
    if (el) {
      const focus = handle !== undefined && handle === handle.ownerDocument.activeElement;
      settle.current = { item: d.item, rect: el.getBoundingClientRect(), focus, pointer: d.pointer };
    }
    update(null);
  }

  function drop() {
    const d = dragRef.current;
    if (!d) return;
    finish(d);
    say('drop', d, d.to);
    if (d.to.container !== d.from.container || d.to.index !== d.from.index) {
      onDrop(d.item, d.from, d.to);
    }
  }

  function cancel() {
    press.current = null;
    const d = dragRef.current;
    if (!d) return;
    finish(d);
    say('cancel', d, d.from);
  }

  /** The top-left corner the lifted item takes at `to`, in viewport coordinates at lift. */
  function slotOf(d: Drag, to: DragPlace) {
    const { items, containers: boxes, lifted, inset, gap } = d.geometry;
    const box = boxes.get(to.container) ?? lifted;
    if (to.container === d.from.container) {
      if (slots) return { x: lifted.left, y: lifted.top };
      const ref = items.get(containerOf(to.container).items[to.index]) ?? lifted;
      return { x: lifted.left, y: to.index > d.from.index ? ref.bottom - lifted.height : ref.top };
    }
    if (slots) {
      return {
        x: box.left + (box.width - lifted.width) / 2,
        y: box.top + (box.height - lifted.height) / 2,
      };
    }
    const target = containerOf(to.container).items;
    const x = box.left + inset.x;
    const next = items.get(target[to.index]);
    if (next) return { x, y: next.top };
    const last = items.get(target[target.length - 1]);
    return { x, y: last ? last.bottom + gap : box.top + inset.y };
  }

  /** How far a container's contents have moved in the viewport since lift, by any scrolling. */
  function scrolled(d: Drag, id: string) {
    const el = elements.containers.get(id);
    const then = d.geometry.containers.get(id);
    const from = d.geometry.scrolls.get(id);
    if (!el || !then || !from) return { x: 0, y: 0 };
    const now = el.getBoundingClientRect();
    return {
      x: now.left - then.left - (el.scrollLeft - from.x),
      y: now.top - then.top - (el.scrollTop - from.y),
    };
  }

  function pointerTarget(d: Drag, px: number, py: number): DragPlace {
    let over: string | undefined;
    for (const [id, el] of elements.containers) {
      const r = el.getBoundingClientRect();
      if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) over = id;
    }
    if (slots) {
      return over === undefined || over === d.from.container
        ? d.from
        : { container: over, index: 0 };
    }
    const container = containerOf(over ?? d.to.container);
    const { items, lifted } = d.geometry;
    const centre = lifted.top + lifted.height / 2 + d.dy;
    const shift = scrolled(d, container.id).y;
    const index = container.items.filter((id) => {
      const r = items.get(id);
      return id !== d.item && r !== undefined && r.top + shift + r.height / 2 < centre;
    }).length;
    return { container: container.id, index };
  }

  function follow(d: Drag, px: number, py: number) {
    const p = press.current;
    if (!p) return;
    const moved = { ...d, dx: px - p.x, dy: py - p.y, scroll: scrolled(d, d.from.container) };
    moveTo(moved, pointerTarget(moved, px, py));
  }

  function step(d: Drag, key: string): DragPlace {
    const at = containers.findIndex((c) => c.id === d.to.container);
    const forward = key === 'ArrowDown' || key === 'ArrowRight';
    if (slots) {
      const next = containers[(at + (forward ? 1 : -1) + containers.length) % containers.length];
      return next.id === d.from.container ? d.from : { container: next.id, index: 0 };
    }
    const vertical = key === 'ArrowUp' || key === 'ArrowDown';
    const next = vertical ? containers[at] : containers[at + (forward ? 1 : -1)];
    if (!next) return d.to;
    const max = next.items.length - (next.id === d.from.container ? 1 : 0);
    const index = vertical ? d.to.index + (forward ? 1 : -1) : d.to.index;
    return { container: next.id, index: Math.min(max, Math.max(0, index)) };
  }

  function register(map: Map<string, HTMLElement>, id: string) {
    return (el: HTMLElement | null) => {
      if (!el) return;
      map.set(id, el);
      return () => {
        if (map.get(id) === el) map.delete(id);
      };
    };
  }

  function shiftOf(d: Drag, id: string) {
    const { container, index } = placeOf(id);
    const size = d.geometry.lifted.height + d.geometry.gap;
    const after = container === d.from.container && index > d.from.index;
    const room = container === d.to.container && index - (after ? 1 : 0) >= d.to.index;
    return (room ? size : 0) - (after ? size : 0);
  }

  return {
    drag,
    message,
    instructionsId,

    handleProps: (item: string) => ({
      ref: register(elements.handles, item),
      'aria-describedby': instructionsId,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (dragRef.current || press.current || event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.focus({ focusVisible: false });
        event.currentTarget.setPointerCapture(event.pointerId);
        press.current = { item, id: event.pointerId, x: event.clientX, y: event.clientY };
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        const p = press.current;
        if (!p || event.pointerId !== p.id) return;
        const dx = event.clientX - p.x;
        const dy = event.clientY - p.y;
        if (!dragRef.current && Math.hypot(dx, dy) < 4) return;
        follow(dragRef.current ?? lift(p.item, true), event.clientX, event.clientY);
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerId !== press.current?.id) return;
        press.current = null;
        drop();
      },
      onPointerCancel: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerId === press.current?.id) cancel();
      },
      onLostPointerCapture: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerId === press.current?.id) cancel();
      },
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        const d = dragRef.current;
        if (!d) {
          if (!isActivation(event)) return;
          event.preventDefault();
          lift(item, false);
        } else if (event.key === 'Escape') {
          event.preventDefault();
          cancel();
        } else if (!d.pointer && isActivation(event)) {
          event.preventDefault();
          drop();
        } else if (!d.pointer && event.key.startsWith('Arrow')) {
          event.preventDefault();
          moveTo(d, step(d, event.key));
        }
      },
      // A window losing focus blurs the handle too but keeps it the active element.
      onBlur: (event: FocusEvent<HTMLElement>) => {
        const stays = event.currentTarget === event.currentTarget.ownerDocument.activeElement;
        if (dragRef.current && !dragRef.current.pointer && !stays) cancel();
      },
    }),

    itemProps: (id: string) => {
      let transform: string | undefined;
      if (drag?.item === id) {
        const slot = slotOf(drag, drag.to);
        const { lifted } = drag.geometry;
        transform = drag.pointer
          ? `translate(${drag.dx - drag.scroll.x}px, ${drag.dy - drag.scroll.y}px)`
          : `translate(${slot.x - lifted.left}px, ${slot.y - lifted.top}px)`;
      } else if (drag && !slots) {
        const shift = shiftOf(drag, id);
        if (shift) transform = `translateY(${shift}px)`;
      }
      return {
        ref: register(elements.items, id),
        style: transform ? { transform } : undefined,
        'data-lifted': drag?.item === id ? (drag.pointer ? 'pointer' : 'keyboard') : undefined,
        onAnimationEnd: (event: AnimationEvent<HTMLElement>) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.removeAttribute('data-settling');
          }
        },
      };
    },

    containerProps: (id: string) => {
      const over = drag?.to.container === id;
      let style: CSSProperties | undefined;
      if (drag && over && !slots) {
        const box = drag.geometry.containers.get(id) ?? drag.geometry.lifted;
        const slot = slotOf(drag, drag.to);
        const { lifted } = drag.geometry;
        // The slot is drawn inside the container's scrolled content.
        const scroll = drag.geometry.scrolls.get(id) ?? { x: 0, y: 0 };
        style = {
          '--_slot-x': `${slot.x - box.left + scroll.x}px`,
          '--_slot-y': `${slot.y - box.top + scroll.y}px`,
          '--_slot-w': `${lifted.width}px`,
          '--_slot-h': `${lifted.height}px`,
          '--_room': drag.from.container === id ? undefined : `${lifted.height}px`,
        } as CSSProperties;
      }
      return {
        ref: register(elements.containers, id),
        style,
        'data-over': over || undefined,
      };
    },
  };
}
