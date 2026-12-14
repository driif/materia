import { type HTMLAttributes, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { Piece } from '../../core/Piece';
import { RUNES } from '../../core/runes';

export interface AstrolabeProps extends HTMLAttributes<HTMLDivElement> {
  /** Fraction of a turn the rule points at, 0–1; e.g. the time of day, midnight at the top. */
  value: number;
  /** Accessible name. */
  label?: string;
  /** Spoken value; defaults to the time of day. */
  valueText?: (value: number) => string;
  /** Shapes the stones. */
  seed?: string;
  ref?: Ref<HTMLDivElement>;
}

const clock = (v: number) => {
  const minutes = Math.round((((v % 1) + 1) % 1) * 24 * 60) % (24 * 60);
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
};

const ROMAN = ['XXIV', 'III', 'VI', 'IX', 'XII', 'XV', 'XVIII', 'XXI'];

/** A hexagonal crystal seen from its tip: six faces, lit from the top left. */
const CRYSTAL = Array.from({ length: 6 }, (_, k) => {
  const a = (deg: number) => [Math.cos((deg * Math.PI) / 180) * 46, Math.sin((deg * Math.PI) / 180) * 46];
  const [x1, y1] = a(k * 60 - 90);
  const [x2, y2] = a(k * 60 - 30);
  return { d: `M0 0L${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}Z`, light: Math.cos(((k * 60 - 60 - 225) * Math.PI) / 180) };
});

/**
 * A decorative instrument: concentric carved rings turning slowly around a crystal, and a rule
 * of light pointing at `value`, by default the hour of the day on a carved 24-hour ring.
 */
export function Astrolabe({
  value,
  label = 'Astrolabe',
  valueText = clock,
  seed = 'astrolabe',
  className,
  ...props
}: AstrolabeProps) {
  const runes = useMemo(() => Array.from({ length: 16 }, (_, i) => RUNES[(i * 7) % RUNES.length]), []);
  return (
    <div {...props} className={cx('ma-astrolabe', className)} role="img" aria-label={`${label}: ${valueText(value)}`}>
      <Piece seed={`${seed}:mater`} shape="pebble" rough={0.25} depth="lg" fractures={2} reach={0.4} />
      <svg className="ma-astrolabe__limb" viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="88" />
        <circle r="70" />
        {Array.from({ length: 96 }, (_, i) => (
          <line key={i} y1={-88} y2={i % 4 ? -84 : -80} transform={`rotate(${i * 3.75})`} />
        ))}
        {ROMAN.map((n, i) => (
          <text key={n} y={-74} transform={`rotate(${i * 45})${i > 2 && i < 6 ? ' rotate(180 0 -76.5)' : ''}`}>
            {n}
          </text>
        ))}
      </svg>
      <span className="ma-astrolabe__well">
        <Piece seed={`${seed}:well`} shape="pebble" rough={0.15} sunken />
      </span>
      <span className="ma-astrolabe__rete">
        <Piece seed={`${seed}:rete`} shape="pebble" rough={0.2} depth="md" />
        {/* Carving filters sit on unturned wrappers, so the shadows keep the window's side. */}
        <span className="ma-astrolabe__carving">
          <svg className="ma-astrolabe__runes" viewBox="-100 -100 200 200" aria-hidden="true">
            <circle r="84" />
            <circle r="52" />
            {runes.map((d, i) => (
              <path key={i} d={d} transform={`rotate(${i * 22.5}) translate(-5 -77)`} />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} y1={-52} y2={-60} transform={`rotate(${i * 30})`} />
            ))}
          </svg>
        </span>
      </span>
      <span className="ma-astrolabe__socket">
        <Piece seed={`${seed}:socket`} shape="pebble" rough={0.3} sunken />
        <svg className="ma-astrolabe__crystal" viewBox="-50 -50 100 100" aria-hidden="true">
          {CRYSTAL.map((f) => (
            <path key={f.d} d={f.d} fillOpacity={0.35 + f.light * 0.3} />
          ))}
          <circle className="ma-astrolabe__heart" r="16" />
        </svg>
      </span>
      <span className="ma-astrolabe__carving ma-astrolabe__rule-cut">
        <svg viewBox="-100 -100 200 200" style={{ rotate: `${value * 360}deg` }} aria-hidden="true">
          <path d={RULE} />
        </svg>
      </span>
      <svg className="ma-astrolabe__rule" viewBox="-100 -100 200 200" style={{ rotate: `${value * 360}deg` }} aria-hidden="true">
        <path d={RULE} />
        <path className="ma-astrolabe__rule-core" d={RULE} />
      </svg>
    </div>
  );
}

const RULE = 'M0 -24V-86M-4 -80L0 -88L4 -80';
