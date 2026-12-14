/** Deterministic randomness from a string, so a piece keeps its shape across renders and SSR. */
export function random(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

type Point = [number, number];

const pct = ([x, y]: Point) => `${x.toFixed(2)}% ${y.toFixed(2)}%`;

/**
 * A hand-cut silhouette in percent: chamfered corners of different sizes, edges that wander a
 * little and one or two chips knocked out of the rim. `aspect` is width / height, so insets
 * come out about the same in pixels on both axes.
 */
export function silhouette(seed: string, aspect = 3, rough = 1): { clip: string; points: Point[] } {
  const r = random(seed);
  const unit = 1.6 * rough;
  const ix = (v: number) => (v * unit) / aspect;
  const iy = (v: number) => v * unit;
  const corner = () => 1.6 + r() * 4.2;
  const points: Point[] = [];
  const edge = (from: Point, to: Point, inward: Point, steps: number) => {
    for (let i = 1; i < steps; i++) {
      const t = i / steps + (r() - 0.5) * (0.5 / steps);
      const wobble = r() * 0.55;
      const chip = r() < 0.16 ? 1.2 + r() * 2.2 : 0;
      points.push([
        from[0] + (to[0] - from[0]) * t + ix(inward[0] * (wobble + chip)),
        from[1] + (to[1] - from[1]) * t + iy(inward[1] * (wobble + chip)),
      ]);
    }
  };
  const [a, b, c, d] = [corner(), corner(), corner(), corner()];
  const steps = Math.max(3, Math.round(aspect * 2));
  points.push([ix(a), 0]);
  edge([ix(a), 0], [100 - ix(b), 0], [0, 1], steps);
  points.push([100 - ix(b), 0], [100, iy(b * 0.8)]);
  edge([100, iy(b * 0.8)], [100, 100 - iy(c * 0.8)], [-1, 0], 3);
  points.push([100, 100 - iy(c * 0.8)], [100 - ix(c), 100]);
  edge([100 - ix(c), 100], [ix(d), 100], [0, -1], steps);
  points.push([ix(d), 100], [0, 100 - iy(d * 0.8)]);
  edge([0, 100 - iy(d * 0.8)], [0, iy(a * 0.8)], [1, 0], 3);
  points.push([0, iy(a * 0.8)]);
  return { clip: `polygon(${points.map(pct).join(', ')})`, points };
}

/**
 * Fractures in a 100×100 box: each starts at the rim, runs inward in short jagged steps and may
 * fork once. Returned as SVG path data, widest first so the opening of the crack reads deepest.
 */
/** `stretch` widens sideways steps to cancel a wide piece's horizontal squash; ~aspect / 2. */
export function cracks(
  seed: string,
  count = 1,
  length = 1,
  grain = false,
  stretch = 1.6,
  round = false,
): string[] {
  const r = random(`${seed}:crack`);
  const paths: string[] = [];
  if (grain) {
    // Wood splits along the grain: in from an end, nearly level, wandering only a little.
    for (let n = 0; n < count; n++) {
      const fromLeft = r() < 0.5;
      let x = fromLeft ? -2 : 102;
      // Keep clear of the middle band, where the lettering sits.
      let y = r() < 0.5 ? 8 + r() * 10 : 82 + r() * 10;
      const lane = y;
      const pts: Point[] = [[x, y]];
      const steps = Math.round((5 + r() * 4) * length);
      for (let i = 0; i < steps; i++) {
        x += (fromLeft ? 1 : -1) * (4 + r() * 6);
        y += (r() - 0.5) * 7;
        y = Math.max(lane - 6, Math.min(lane + 6, y));
        pts.push([x, Math.max(5, Math.min(95, y))]);
      }
      paths.push(`M${pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L')}`);
    }
    return paths;
  }
  for (let n = 0; n < count; n++) {
    const fromTop = r() < 0.5;
    // A round piece has no corners to start from: enter through the rim instead.
    let x = round ? 30 + r() * 40 : r() < 0.5 ? 2 + r() * 16 : 82 + r() * 16;
    let y = fromTop ? -2 : 102;
    let angle = (fromTop ? 90 : -90) + (r() - 0.5) * 70;
    const main: Point[] = [[x, y]];
    const steps = Math.round((5 + r() * 4) * length);
    for (let i = 0; i < steps; i++) {
      angle += (r() - 0.5) * 70;
      angle = Math.max(fromTop ? 20 : -160, Math.min(fromTop ? 160 : -20, angle));
      const step = 6 + r() * 9;
      x += Math.cos((angle * Math.PI) / 180) * step * stretch;
      y += Math.sin((angle * Math.PI) / 180) * step;
      // On a wide piece the lettering fills the middle band: keep to the rim it entered from.
      if (stretch >= 1) y = fromTop ? Math.min(y, 24) : Math.max(y, 76);
      main.push([x, y]);
    }
    paths.push(`M${main.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L')}`);
    const at = main[1 + Math.floor(r() * (main.length - 2))];
    if (at && r() < 0.8) {
      let [bx, by] = at;
      let ba = angle + (r() < 0.5 ? 50 : -50);
      const branch: Point[] = [[bx, by]];
      for (let i = 0; i < 2 + Math.floor(r() * 3); i++) {
        ba += (r() - 0.5) * 60;
        bx += Math.cos((ba * Math.PI) / 180) * (4 + r() * 6) * stretch;
        by += Math.sin((ba * Math.PI) / 180) * (4 + r() * 6);
        if (stretch >= 1) by = fromTop ? Math.min(by, 24) : Math.max(by, 76);
        branch.push([bx, by]);
      }
      paths.push(`M${branch.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L')}`);
    }
  }
  return paths;
}

/** Where in the texture a piece was cut from, so no two stones show the same grain. */
export function cutFrom(seed: string) {
  const r = random(`${seed}:cut`);
  return { x: `${Math.round(r() * 900)}px`, y: `${Math.round(r() * 900)}px`, turn: r() };
}

/**
 * A worn pebble or cabochon: an ellipse whose radius swells and dips smoothly, with a facet or two
 * knocked flat. Percent coordinates, so it follows the element's own proportions.
 */
export function pebble(seed: string, rough = 1): string {
  const r = random(`${seed}:pebble`);
  const n = 30;
  const waves = [r() * 6.28, r() * 6.28, r() * 6.28];
  const flats = [Math.floor(r() * n), Math.floor(r() * n)];
  const points: Point[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    let k =
      1 -
      rough *
        (0.035 * Math.sin(2 * a + waves[0]) +
          0.025 * Math.sin(3 * a + waves[1]) +
          0.015 * Math.sin(5 * a + waves[2]) +
          0.02);
    if (flats.some((f) => Math.abs(f - i) <= 1)) k -= 0.025 * rough;
    points.push([50 + Math.cos(a) * 50 * k, 50 + Math.sin(a) * 50 * k]);
  }
  return `polygon(${points.map(pct).join(', ')})`;
}
