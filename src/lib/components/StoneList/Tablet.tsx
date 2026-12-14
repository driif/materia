import type { useDragList } from '../../core/useDragList';
import { Piece } from '../../core/Piece';

type DragList = ReturnType<typeof useDragList>;

interface TabletProps {
  title: string;
  detail?: string;
  seed: string;
  aspect: number;
  fractures: number;
  gripLabel: string;
  item: ReturnType<DragList['itemProps']>;
  handle: ReturnType<DragList['handleProps']>;
}

/** A stone tablet in a sortable list, lifted by the grip carved into its left end. */
export function Tablet({ title, detail, seed, aspect, fractures, gripLabel, item, handle }: TabletProps) {
  return (
    <li {...item} className="ma-tablet">
      <Piece seed={seed} aspect={aspect} depth="md" fractures={fractures} reach={0.85} />
      <button type="button" className="ma-tablet__grip" aria-label={gripLabel} {...handle}>
        <span className="ma-tablet__hollow">
          <Piece seed={`${seed}:grip`} shape="pebble" rough={1.4} sunken />
        </span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path className="ma-tablet__groove" d="M4 4.5H12M4 8H12M4 11.5H12" />
          <path className="ma-tablet__fire" d="M4 4.5H12M4 8H12M4 11.5H12" />
        </svg>
      </button>
      <span className="ma-tablet__text">
        <span className="ma-tablet__title">{title}</span>
        {detail && <span className="ma-tablet__detail">{detail}</span>}
      </span>
    </li>
  );
}

/** The cut in the surface where the lifted tablet will land; sized and placed by the drag hook. */
export function TabletSlot({ seed }: { seed: string }) {
  return (
    <span className="ma-tablet-slot" aria-hidden="true">
      <Piece seed={seed} aspect={4} rough={0.6} sunken />
    </span>
  );
}
