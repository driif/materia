# Materia

A React component library whose pieces look like real, touchable objects: cut from **Glacial
Marble** (light) or **Ember Oak** (dark). Where the material has cracked, light from a rare
crystal rises through it (turquoise in marble, embers in oak; amethyst / garnet for rare things).
It is not a flat UI kit with textures: every element is a physical piece with thickness, lit
edges, a cast shadow, carved or burned lettering.

## Layout

- `src/lib/core/` — shared primitives. `Piece` (the cut body of every element: slab or pebble,
  bevel, thickness, fractures whose light follows `--glow`), `MateriaRoot` + `useMaterial`,
  `Filters` (SVG lighting), `geometry.ts` (seeded silhouettes, cracks), `icons.tsx` (carved
  single-stroke signs), `runes.ts`, `useDragList.ts` (pointer/touch/keyboard drag and drop between
  lists, with screen-reader announcements), `cx`.
- `src/lib/styles/` — `tokens.css` (every material value), `base.css` (fonts, `--glow`, lettering
  classes `.ma-inscription`, `.ma-carved`, `.ma-text`, `.ma-visually-hidden`), `piece.css`.
- `src/lib/components/<Name>/<Name>.tsx` + `<Name>.css` — one folder per component. Component CSS
  is picked up automatically (glob in `src/main.tsx`).
- `src/lib/index.ts` — public exports.
- `src/site/gallery/<Name>.tsx` — one demo per component, exporting `meta` and `Demo`; picked up
  automatically. Groups are in `src/site/gallery/types.ts`.

Reference components to copy patterns from: `Button`, `IconButton`, `Plate`, `RuneScale`.

## Look

- **Physical first.** A control is a piece of material: build it from `<Piece>` (raised) or
  `<Piece sunken>` (a groove, track, socket or field cut into the surface). Never a flat
  rectangle with a border, never `border-radius` pills, never glassmorphism or gradients-as-UI.
- **Light comes from cracks and carvings**, never a generic outer glow on a box. Drive it with
  `--glow` (0–1): rest low, hover ~0.75, active/selected ~1. Colours: `--ma-energy`,
  `--ma-core`, `--ma-fire` (light inside carvings), `--ma-rare`, `--ma-danger`.
- **Lettering is cut, not typed.** Labels use `filter: var(--ma-carve)`, headings
  `.ma-inscription` (carved in marble, ember-burned in oak). Text colours only from
  `--ma-ink`, `--ma-ink-strong`, `--ma-text`, `--ma-text-muted`. Small text on oak must stay
  legible (pale carved wood).
- Light from top left: highlights top/left, shadows bottom/right. Pressed pieces sink
  (`translateY`, shorter cast).
- Every value from `--ma-*` tokens or `color-mix` of them; a genuinely new material value goes in
  `tokens.css` for **both** materials. Check every component in both: `?m=oak`.
- Motion is slow and physical (`--ma-ease`), and stops under `prefers-reduced-motion`.

## Code

- React 19 function components, named exports, `ref` as a prop. No `forwardRef`, no default
  exports, no runtime dependencies beyond React.
- SSR safe: no `window`/`document` at module level or in render.
- Plain CSS, BEM `ma-<name>`, `ma-<name>__part`, `ma-<name>--mod`; state via ARIA attributes or
  `data-*`.
- Accessible: native elements first (`button`, `input`, `dialog`, `details`, `popover`), visible
  `:focus-visible` ring (`outline: 1.5px solid var(--ma-focus)`), correct roles and labels,
  keyboard operation. User-visible strings are props with English defaults.
- Controlled props where state matters (`value`/`onChange`), sensible defaults for everything.
- Minimal code: no speculative props or variants. Comments only for non-obvious mechanisms.
- `pnpm typecheck` must pass. Dev server: `pnpm dev` (port 4500).
