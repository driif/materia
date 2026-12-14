import { type HTMLAttributes, type ReactNode, type Ref, useId } from 'react';
import { cx } from '../../core/cx';
import { ChevronDownSign } from '../../core/icons';
import { Piece } from '../../core/Piece';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: AccordionItem[];
  /** Opening one lid closes the others. */
  exclusive?: boolean;
  /** Ids of the items open at first. */
  defaultOpen?: string[];
  ref?: Ref<HTMLDivElement>;
}

/**
 * Hinged stone lids, one above each compartment. Lifting a lid tilts it back on its hinge and
 * light from the sunken compartment below shows through the line carved across it.
 * Native `details`/`summary`.
 */
export function Accordion({ items, exclusive = false, defaultOpen, className, ...props }: AccordionProps) {
  const name = useId();
  return (
    <div {...props} className={cx('ma-accordion', className)}>
      {items.map((item) => (
        <details
          key={item.id}
          className="ma-accordion__item"
          name={exclusive ? name : undefined}
          open={defaultOpen?.includes(item.id)}
        >
          <summary className="ma-accordion__lid">
            <Piece seed={`lid:${item.id}`} aspect={7} rough={0.55} />
            <span className="ma-accordion__title">{item.title}</span>
            <span className="ma-accordion__rule" aria-hidden="true" />
            <ChevronDownSign className="ma-accordion__sign" />
          </summary>
          <div className="ma-accordion__well">
            <Piece seed={`well:${item.id}`} sunken aspect={5} rough={0.35} fractures={1} reach={0.45} />
            <div className="ma-accordion__content">{item.content}</div>
          </div>
        </details>
      ))}
    </div>
  );
}
