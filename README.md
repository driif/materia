# Materia

React components that look like real pieces of material: cut from **Glacial Marble** or
**Ember Oak**, with thickness, lit edges, carved or burned lettering, and crystal light rising
through their cracks.

**Gallery:** https://driif.github.io/materia/ (switch materials with the stone at the top right).

37 components: buttons, fields (text, select, checkbox, radio, switch, slider), instruments (rune
scale, dial, vein progress, moon phase, gem rating, numerals, astrolabe), surfaces (plates, relic
cards, inlays, medallions, ledger), navigation (tabs, accordion, pagination, stepper,
breadcrumb), overlays (dialog, tooltip, toasts, menu) and a drag-and-drop workbench (sortable
stones, kanban board, gem altar, reliquary). No runtime dependencies beyond React 19; plain CSS
with SVG lighting filters.

```tsx
import { Button, MateriaRoot } from '@driif/materia';

<MateriaRoot material="oak">
  <Button variant="awake">Begin survey</Button>
</MateriaRoot>
```

Not yet published to npm.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4500
pnpm build
```

## Licences

Code: MIT. Textures: [ambientCG](https://ambientcg.com), CC0. Fonts: EB Garamond and Inter,
SIL Open Font License (texts in `public/fonts/`).
