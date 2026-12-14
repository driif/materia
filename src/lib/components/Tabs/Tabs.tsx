import { type HTMLAttributes, type KeyboardEvent, type ReactNode, type Ref, useId, useRef, useState } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';

export interface TabItem {
  id: string;
  label: ReactNode;
  panel: ReactNode;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  tabs: TabItem[];
  /** Selected tab id; leave out to let the tabs keep their own state. */
  value?: string;
  onChange?: (id: string) => void;
  /** Accessible name of the tab list. */
  label?: string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Stone tablets standing in a carved groove. The chosen one rises and light comes up its crack;
 * its panel is cut into the slab below. Arrows, Home and End move between tablets.
 */
export function Tabs({ tabs, value, onChange, label = 'Sections', className, ...props }: TabsProps) {
  const [own, setOwn] = useState(tabs[0]?.id);
  const selected = value ?? own;
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (next: string) => {
    setOwn(next);
    onChange?.(next);
  };
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const to = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[
      event.key
    ];
    if (to === undefined) return;
    event.preventDefault();
    refs.current[to]?.focus();
    select(tabs[to].id);
  };

  return (
    <div {...props} className={cx('ma-tabs', className)}>
      <div className="ma-tabs__rail">
        <span className="ma-tabs__groove">
          <Piece seed={`tabs:${id}:groove`} sunken aspect={10} rough={0.4} />
        </span>
        <div className="ma-tabs__list" role="tablist" aria-label={label}>
          {tabs.map((tab, i) => {
            const on = tab.id === selected;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${tab.id}`}
                aria-selected={on}
                aria-controls={`${id}-panel-${tab.id}`}
                tabIndex={on ? 0 : -1}
                className="ma-tabs__tab"
                onClick={() => select(tab.id)}
                onKeyDown={(event) => onKeyDown(event, i)}
              >
                <Piece seed={`tablet:${tab.id}`} aspect={2.6} rough={0.9} depth="sm" fractures={1} reach={1.2} />
                <span className="ma-tabs__label">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          tabIndex={0}
          hidden={tab.id !== selected}
          className="ma-tabs__panel"
        >
          <Piece seed={`tabs:${id}:panel`} sunken aspect={3} rough={0.3} />
          <div className="ma-tabs__content">{tab.panel}</div>
        </div>
      ))}
    </div>
  );
}
