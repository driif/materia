import { type CSSProperties, useMemo } from 'react';
import { cracks, cutFrom, pebble, silhouette } from './geometry';
import { useMaterial } from './material';

export type PieceShape = 'slab' | 'pebble';

export interface PieceProps {
  /** Shapes the piece and picks where in the stone or wood it was cut from. */
  seed: string;
  /** `slab`: a hand-cut tablet with chipped corners; `pebble`: a worn, rounded stone. */
  shape?: PieceShape;
  /** Width over height of the slab, so its chips come out the same size on both axes. */
  aspect?: number;
  /** How hard the edges were knocked about; 0.3 for large dressed plates. */
  rough?: number;
  /** Bevel, thickness and cast shadow. */
  depth?: 'sm' | 'md' | 'lg';
  /** Carved into the surface instead of standing on it: fields, tracks, sockets. */
  sunken?: boolean;
  /** How many fractures run through it; light rises from them as `--glow` goes up. */
  fractures?: number;
  /** Fracture length relative to the piece. */
  reach?: number;
}

/**
 * The body of every Materia element: a piece of marble or oak with thickness, lit edges, a cast
 * shadow and optional fractures. Fills its nearest positioned ancestor, behind its content.
 * The ancestor drives the light inside the fractures with the `--glow` custom property (0–1).
 */
export function Piece({
  seed,
  shape = 'slab',
  aspect = 3,
  rough = 1,
  depth = 'md',
  sunken = false,
  fractures = 0,
  reach = 1,
}: PieceProps) {
  const grain = useMaterial() === 'oak';
  const style = useMemo(() => {
    const from = cutFrom(seed);
    const clip = shape === 'pebble' ? pebble(seed, rough) : silhouette(seed, aspect, rough).clip;
    return { '--cut': clip, '--tx': from.x, '--ty': from.y } as CSSProperties;
  }, [seed, shape, aspect, rough]);
  const paths = useMemo(() => {
    if (!fractures) return [];
    const slab = shape === 'slab';
    const stretch = slab ? Math.max(0.35, Math.min(1.6, aspect / 2)) : 1;
    return cracks(seed, fractures, grain && slab ? reach * 1.4 : reach, grain && slab, stretch, !slab);
  }, [seed, fractures, reach, grain, shape, aspect]);
  return (
    <span
      className={`ma-piece ma-piece--${depth}${sunken ? ' ma-piece--sunken' : ''}`}
      style={style}
      aria-hidden="true"
    >
      <span className="ma-piece__body">
        {!sunken && <span className="ma-piece__side" />}
        <span className="ma-piece__face" />
      </span>
      {paths.length > 0 && (
        <svg className="ma-fractures" viewBox="0 0 100 100" preserveAspectRatio="none">
          {paths.map((d) => (
            <g key={d}>
              <path className="ma-fractures__spill" d={d} filter="url(#ma-crack-spill)" />
              <path className="ma-fractures__light" d={d} filter="url(#ma-crack-glow)" />
              <path className="ma-fractures__split" d={d} />
              <path className="ma-fractures__core" d={d} />
            </g>
          ))}
        </svg>
      )}
    </span>
  );
}
