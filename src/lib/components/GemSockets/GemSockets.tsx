import { type CSSProperties, type HTMLAttributes, type Ref, useMemo } from 'react';
import { cx } from '../../core/cx';
import { cracks } from '../../core/geometry';
import { useMaterial } from '../../core/material';
import { Piece } from '../../core/Piece';
import { type DragPlace, useDragList } from '../../core/useDragList';

export interface Gem {
  id: string;
  name: string;
  tint: 'turquoise' | 'amethyst' | 'garnet' | 'ember';
}

export interface GemAnnouncement {
  phase: 'lift' | 'move' | 'drop' | 'cancel';
  gem: Gem;
  /** The socket in question, counted from 0; `null` for the tray. */
  socket: number | null;
  sockets: number;
  /** Every socket holds a gem once this drop lands. */
  complete: boolean;
}

export interface GemSocketsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Every gem; those not set in a socket lie loose in the tray. */
  gems: Gem[];
  /** The gem id set in each socket, or `null`; its length is the number of sockets. */
  value: (string | null)[];
  onChange: (value: (string | null)[]) => void;
  /** Accessible name of the whole piece. */
  label?: string;
  /** Carved over the tray of loose gems. */
  trayLabel?: string;
  /** Carved under the altar. */
  status?: (filled: number, sockets: number) => string;
  /** Accessible name of each gem. */
  gemLabel?: (gem: Gem, socket: number | null) => string;
  /** How to move a gem with the keyboard, read with each gem. */
  instructions?: string;
  /** What a screen reader hears as a gem is lifted, moved, set or put back. */
  announce?: (announcement: GemAnnouncement) => string;
  ref?: Ref<HTMLDivElement>;
}

const TRAY = 'tray';
const socketId = (i: number) => `socket:${i}`;
const socketOf = (container: string) => (container === TRAY ? null : Number(container.slice(7)));

const defaultAnnounce = ({ phase, gem, socket, sockets, complete }: GemAnnouncement) => {
  const where = socket === null ? 'the tray' : `socket ${socket + 1} of ${sockets}`;
  if (phase === 'lift') return `${gem.name} lifted.`;
  if (phase === 'move') return `Over ${where}.`;
  if (phase === 'cancel') return `${gem.name} put back.`;
  if (socket === null) return `${gem.name} returned to the tray.`;
  return `${gem.name} set in ${where}.${complete ? ' Every socket is filled; the altar wakes.' : ''}`;
};

/** Where every gem ends up when `gem` is dropped from `from` onto `to`; a seated gem swaps out. */
function settle(value: (string | null)[], gem: string, from: DragPlace, to: DragPlace) {
  const next = [...value];
  const source = socketOf(from.container);
  const target = socketOf(to.container);
  const displaced = target === null ? null : next[target];
  if (source !== null) next[source] = target === null ? null : displaced;
  if (target !== null) next[target] = gem;
  return next;
}

/** The altar's drawing, in units of about a pixel so the carving filters keep their scale. */
const BOX = 400;
const RING = 132;
const HOLE = 40;
const CORE = 44;
/** A four-pointed star cut at the centre of the altar. */
const SIGIL = 'M200 166L207.6 192.4 234 200 207.6 207.6 200 234 192.4 207.6 166 200 192.4 192.4Z';
const at = (angle: number, r: number) => [BOX / 2 + r * Math.cos(angle), BOX / 2 + r * Math.sin(angle)];
const pt = ([x, y]: number[]) => `${x.toFixed(2)} ${y.toFixed(2)}`;

function channels(count: number) {
  const step = (Math.PI * 2) / count;
  const gap = Math.asin(HOLE / RING);
  return Array.from({ length: count }, (_, i) => {
    const a = -Math.PI / 2 + i * step;
    const arc = (to: number) =>
      `M${pt(at(a + Math.sign(to) * gap, RING))} A${RING} ${RING} 0 0 ${to > 0 ? 1 : 0} ${pt(at(a + to, RING))}`;
    return {
      centre: at(a, RING),
      spoke: `M${pt(at(a, RING - HOLE))} L${pt(at(a, CORE))}`,
      cw: arc(step / 2),
      ccw: arc(-step / 2),
    };
  });
}

/**
 * Loose crystals and a carved altar with a socket for each. A gem set in a socket seats with a
 * click and its light runs out along the channels cut between them; when every socket holds a
 * gem, the altar wakes. Pointer, touch or keyboard (Space to lift, arrows to choose a socket).
 */
export function GemSockets({
  gems,
  value,
  onChange,
  label = 'Gem altar',
  trayLabel = 'Loose crystals',
  status = (filled, sockets) =>
    filled === sockets ? 'The altar is awake' : `${filled} of ${sockets} sockets lit`,
  gemLabel = (gem, socket) => `${gem.name}, ${socket === null ? 'loose' : `in socket ${socket + 1}`}`,
  instructions = 'Press Space to lift a gem, the arrow keys to choose a socket or the tray, Space again to set it, Escape to cancel.',
  announce = defaultAnnounce,
  className,
  ...props
}: GemSocketsProps) {
  const gemOf = (id: string | null) => gems.find((g) => g.id === id);
  const loose = gems.filter((g) => !value.includes(g.id)).map((g) => g.id);
  const { drag, message, instructionsId, itemProps, handleProps, containerProps } = useDragList({
    slots: true,
    containers: [
      { id: TRAY, items: loose },
      ...value.map((g, i) => ({ id: socketId(i), items: g ? [g] : [] })),
    ],
    onDrop: (gem, from, to) => onChange(settle(value, gem, from, to)),
    announce: (a) => {
      const to = { container: a.container, index: 0 };
      const after = a.phase === 'drop' ? settle(value, a.item, drag?.from ?? to, to) : value;
      return announce({
        phase: a.phase,
        gem: gemOf(a.item) ?? gems[0],
        socket: socketOf(a.container),
        sockets: value.length,
        complete: after.every(Boolean),
      });
    },
  });
  const filled = value.filter(Boolean).length;
  const awake = value.length > 0 && filled === value.length;
  const held = gemOf(drag?.item ?? null);
  const paths = useMemo(() => channels(value.length), [value.length]);
  const grain = useMaterial() === 'oak';
  const altarCracks = useMemo(() => cracks('gem-altar', 4, grain ? 1.4 : 1.1, grain), [grain]);

  const piece = (gem: Gem, socket: number | null) => (
    <span {...itemProps(gem.id)} key={gem.id} className="ma-gem-sockets__gem" data-tint={gem.tint}>
      <button
        type="button"
        className="ma-gem-sockets__grip"
        aria-label={gemLabel(gem, socket)}
        {...handleProps(gem.id)}
      >
        <Piece seed={`gem:${gem.id}`} shape="pebble" rough={1.6} depth="sm" fractures={3} reach={0.5} />
      </button>
    </span>
  );

  return (
    <div
      {...props}
      className={cx('ma-gem-sockets', className)}
      role="group"
      aria-label={label}
      data-tint={held?.tint}
      data-dragging={drag ? '' : undefined}
      data-awake={awake || undefined}
    >
      <div className="ma-gem-sockets__shrine">
        <div
          className="ma-gem-sockets__altar"
          style={{ '--_filled': value.length ? filled / value.length : 0 } as CSSProperties}
        >
          <Piece seed="gem-altar" shape="pebble" rough={0.7} depth="lg" />
          {/* The piece's own fractures start at the corners of its box, outside a round stone;
              these are drawn in from the rim, blurred in CSS since an SVG filter region follows a
              thin crack's flat bounding box and cuts the glow off. */}
          <svg className="ma-fractures ma-gem-sockets__fractures" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g transform="translate(50 50) scale(0.8) translate(-50 -50)">
              {altarCracks.map((d) => (
                <g key={d}>
                  <path className="ma-fractures__spill" d={d} />
                  <path className="ma-fractures__light" d={d} />
                  <path className="ma-fractures__split" d={d} />
                  <path className="ma-fractures__core" d={d} />
                </g>
              ))}
            </g>
          </svg>
          <svg className="ma-gem-sockets__channels" viewBox={`0 0 ${BOX} ${BOX}`} aria-hidden="true">
            {/* Each cut: a lit lower lip, the floor, and the shadow under its upper wall. */}
            {['lip', 'floor', 'shade'].map((part) => (
              <g key={part} className={`ma-gem-sockets__groove ma-gem-sockets__groove--${part}`}>
                <circle cx={BOX / 2} cy={BOX / 2} r={RING} />
                <circle cx={BOX / 2} cy={BOX / 2} r={CORE} />
                {paths.map((p) => (
                  <path key={p.spoke} d={p.spoke} />
                ))}
                <path className="ma-gem-sockets__sigil" d={SIGIL} />
              </g>
            ))}
            {paths.map((p, i) => {
              const gem = gemOf(value[i]);
              return (
                <g
                  key={p.spoke}
                  className="ma-gem-sockets__light"
                  data-tint={gem?.tint}
                  data-lit={gem ? '' : undefined}
                >
                  {[p.spoke, p.cw, p.ccw].map((d) => (
                    <g key={d}>
                      <path className="ma-gem-sockets__spill" d={d} pathLength={1} />
                      <path className="ma-gem-sockets__glow" d={d} pathLength={1} />
                      <path className="ma-gem-sockets__core" d={d} pathLength={1} />
                    </g>
                  ))}
                </g>
              );
            })}
            <path className="ma-gem-sockets__sigil-fire" d={SIGIL} />
          </svg>
          {paths.map((p, i) => {
            const gem = gemOf(value[i]);
            return (
              <span
                key={p.spoke}
                className="ma-gem-sockets__socket"
                data-tint={gem?.tint}
                {...containerProps(socketId(i))}
                // Slots mode positions nothing through the container's style.
                style={{ left: `${(p.centre[0] / BOX) * 100}%`, top: `${(p.centre[1] / BOX) * 100}%` }}
              >
                <span className="ma-gem-sockets__pit">
                  <Piece seed={`gem-socket:${i}`} shape="pebble" rough={1.2} sunken />
                </span>
                {gem && piece(gem, i)}
              </span>
            );
          })}
        </div>
        <p className="ma-gem-sockets__status">{status(filled, value.length)}</p>
      </div>

      <div className="ma-gem-sockets__tray-wrap">
        <p className="ma-gem-sockets__tray-label">{trayLabel}</p>
        <div className="ma-gem-sockets__tray" {...containerProps(TRAY)}>
          {gems.map((gem) => (
            <span key={gem.id} className="ma-gem-sockets__hollow">
              <span className="ma-gem-sockets__pit">
                <Piece seed={`gem-hollow:${gem.id}`} shape="pebble" rough={1.2} sunken />
              </span>
              {loose.includes(gem.id) && piece(gem, null)}
            </span>
          ))}
        </div>
      </div>

      <p id={instructionsId} className="ma-visually-hidden">
        {instructions}
      </p>
      <p className="ma-visually-hidden" aria-live="assertive">
        {message}
      </p>
    </div>
  );
}
