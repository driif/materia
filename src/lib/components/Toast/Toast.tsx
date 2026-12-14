import { type CSSProperties, type HTMLAttributes, type ReactNode, type Ref, useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../../core/cx';
import { CloseSign } from '../../core/icons';
import { Piece } from '../../core/Piece';
import { IconButton } from '../IconButton/IconButton';

export interface Toast {
  id: string;
  title: ReactNode;
  message?: ReactNode;
  /** `rare`: amethyst (garnet in oak); `danger`: a red fault line. */
  tone?: 'stone' | 'rare' | 'danger';
}

/** The toasts on the shelf, with `push` (returns the new id) and `dismiss`. */
export function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const next = useRef(0);
  const push = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = `toast-${++next.current}`;
    setToasts((all) => [...all, { ...toast, id }]);
    return id;
  }, []);
  const dismiss = useCallback((id: string) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  return { toasts, push, dismiss };
}

export interface ToastShelfProps extends HTMLAttributes<HTMLDivElement> {
  toasts: Toast[];
  onDismiss: (id: string) => void;
  /** Milliseconds a tablet stays; the light in its fuse drains meanwhile. Paused under the hand. */
  duration?: number;
  /** Accessible name of the region. */
  label?: string;
  dismissLabel?: string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * A shelf in the corner where tablets slide in and stack. Each carries a fuse of light that drains
 * away, then the tablet goes; hovering or focusing the shelf holds them. Announced politely.
 */
export function ToastShelf({
  toasts,
  onDismiss,
  duration = 6000,
  label = 'Notifications',
  dismissLabel = 'Dismiss',
  className,
  style,
  ...props
}: ToastShelfProps) {
  const shelf = useRef<HTMLDivElement>(null);
  // In the top layer, above every stacking context, yet still inside the root for its materials.
  useEffect(() => {
    const el = shelf.current;
    if (el && !el.matches(':popover-open')) el.showPopover();
    return () => el?.hidePopover();
  }, []);

  return (
    <div
      {...props}
      ref={shelf}
      popover="manual"
      role="region"
      aria-label={label}
      className={cx('ma-toast-shelf', className)}
      style={{ '--_life': `${duration}ms`, ...style } as CSSProperties}
    >
      <div className="ma-toast-shelf__stack" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={cx('ma-toast', toast.tone && `ma-toast--${toast.tone}`)}>
            <Piece seed={toast.id} aspect={3.6} rough={0.6} />
            <div className="ma-toast__words">
              <p className="ma-toast__title">{toast.title}</p>
              {toast.message && <p className="ma-toast__message">{toast.message}</p>}
            </div>
            <IconButton label={dismissLabel} icon={<CloseSign />} size="sm" onClick={() => onDismiss(toast.id)} />
            <span className="ma-toast__fuse" aria-hidden="true" onAnimationEnd={() => onDismiss(toast.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
