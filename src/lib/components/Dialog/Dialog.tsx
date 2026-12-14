import { type DialogHTMLAttributes, type ReactNode, type Ref, useEffect, useId, useRef } from 'react';
import { cx } from '../../core/cx';
import { CloseSign } from '../../core/icons';
import { Piece } from '../../core/Piece';
import { IconButton } from '../IconButton/IconButton';

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title' | 'onClose'> {
  open: boolean;
  /** Called on Escape, the close stone, or a click on the dimmed surface. */
  onClose: () => void;
  /** Carved into the slab; names the dialog. */
  title: ReactNode;
  /** Actions along the foot of the slab. */
  actions?: ReactNode;
  closeLabel?: string;
  /** Shapes the slab. */
  seed?: string;
  ref?: Ref<HTMLDialogElement>;
}

/**
 * A heavy slab lowered over the dimmed workbench: it settles, its shadow tightening, and the jolt
 * wakes light in its cracks. Native modal `dialog`; focus returns to where it was on close.
 */
export function Dialog({
  open,
  onClose,
  title,
  actions,
  closeLabel = 'Close',
  seed = 'dialog',
  className,
  children,
  ref,
  ...props
}: DialogProps) {
  const own = useRef<HTMLDialogElement>(null);
  // Whether the press began on the dimmed surface, so a drag out of the slab does not close it.
  const pressedOutside = useRef(false);
  const id = useId();

  useEffect(() => {
    const dialog = own.current;
    if (!dialog || !open) return;
    const back = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      dialog.close();
      back?.focus();
    };
  }, [open]);

  return (
    <dialog
      {...props}
      ref={(el) => {
        own.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      aria-labelledby={`${id}-title`}
      className={cx('ma-dialog', className)}
      // Escape closes the dialog natively; tell the owner, unless it closed it itself.
      onClose={() => open && onClose()}
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedOutside.current && event.target === event.currentTarget) onClose();
        pressedOutside.current = false;
      }}
    >
      <div className="ma-dialog__slab">
        <span className="ma-dialog__shadow" aria-hidden="true" />
        <Piece seed={seed} aspect={1.7} rough={0.4} depth="lg" fractures={2} reach={1.1} />
        <header className="ma-dialog__head">
          <h2 id={`${id}-title`} className="ma-inscription ma-dialog__title">
            {title}
          </h2>
          <IconButton label={closeLabel} icon={<CloseSign />} size="sm" onClick={onClose} />
        </header>
        <div className="ma-dialog__body">{children}</div>
        {actions && <footer className="ma-dialog__actions">{actions}</footer>}
      </div>
    </dialog>
  );
}
