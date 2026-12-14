import { type HTMLAttributes, type ReactNode, type Ref, useMemo, useState } from 'react';
import { cx } from '../../core/cx';
import { random } from '../../core/geometry';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';

export interface RelicCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Engraved on the front. */
  title: string;
  /** A sign (single-stroke SVG in `currentColor`) engraved above the title; defaults to a rune in a ring. */
  sigil?: ReactNode;
  /** Carved on the back. */
  children: ReactNode;
  /** Shows the back. Leave unset to let the card keep its own state. */
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
  /** Name of the button that turns the tablet over; also cut small at its foot. */
  turnLabel?: string;
  /** Shapes the tablet; defaults to the title. */
  seed?: string;
  ref?: Ref<HTMLElement>;
}

/** A tablet that turns over: an engraved sigil and title on the front, carved details on the back. */
export function RelicCard({
  title,
  sigil,
  children,
  flipped,
  defaultFlipped = false,
  onFlippedChange,
  turnLabel = 'Turn over',
  seed,
  className,
  ...props
}: RelicCardProps) {
  const [own, setOwn] = useState(defaultFlipped);
  const back = flipped ?? own;
  const cut = seed ?? `relic:${title}`;
  const rune = useMemo(() => RUNES[Math.floor(random(cut)() * RUNES.length)], [cut]);
  const turn = () => {
    setOwn(!back);
    onFlippedChange?.(!back);
  };
  const hint = (
    <span className="ma-relic__hint" aria-hidden="true">
      {turnLabel}
    </span>
  );
  return (
    <article {...props} className={cx('ma-relic', className)} data-flipped={back || undefined}>
      <div className="ma-relic__body">
        <div className="ma-relic__face" inert={back} aria-hidden={back || undefined}>
          <Piece seed={cut} aspect={0.72} rough={0.55} depth="lg" fractures={2} reach={0.6} />
          <span className="ma-relic__sigil">
            {sigil ?? (
              <svg viewBox="-9 -6 28 28" aria-hidden="true">
                <circle className="ma-relic__groove" cx="5" cy="8" r="12.5" />
                <path className="ma-relic__groove" d={rune} />
                <path className="ma-relic__fire" d={rune} />
              </svg>
            )}
          </span>
          <h3 className="ma-relic__title">{title}</h3>
          {hint}
        </div>
        <div className="ma-relic__face ma-relic__face--back" inert={!back} aria-hidden={!back || undefined}>
          <Piece seed={cut} aspect={0.72} rough={0.55} depth="lg" fractures={2} reach={0.6} />
          <p className="ma-carved ma-relic__back-title">{title}</p>
          <div className="ma-relic__details">{children}</div>
          {hint}
        </div>
      </div>
      <button type="button" className="ma-relic__turn" aria-pressed={back} onClick={turn}>
        <span className="ma-visually-hidden">
          {turnLabel}: {title}
        </span>
      </button>
    </article>
  );
}
