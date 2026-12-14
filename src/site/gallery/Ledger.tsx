import { Ledger, type LedgerColumn } from '../../lib/components/Ledger/Ledger';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'ledger',
  title: 'Ledger',
  group: 'Surfaces',
  order: 5,
  blurb: 'A table cut into a shallow field of the stone: carved header capitals, fine cut lines, figures in old style; sortable headers.',
};

type Find = { id: number; name: string; site: string; mass: number; depth: number };

const finds: Find[] = [
  { id: 1, name: 'Kessel fragment', site: 'Crater rim', mass: 4.2, depth: 12 },
  { id: 2, name: 'Star of the deep', site: 'Ice shelf', mass: 0.8, depth: 365 },
  { id: 3, name: 'Ember core', site: 'Ash field', mass: 17.5, depth: 48 },
  { id: 4, name: 'Glass tear', site: 'Salt flat', mass: 0.3, depth: 3 },
  { id: 5, name: 'Night anvil', site: 'North ridge', mass: 96, depth: 210 },
];

const columns: LedgerColumn<Find>[] = [
  { key: 'name', label: 'Find', sortable: true },
  { key: 'site', label: 'Site' },
  { key: 'mass', label: 'Mass kg', numeric: true, sortable: true, render: (f) => f.mass.toFixed(1) },
  { key: 'depth', label: 'Depth m', numeric: true, sortable: true },
];

export function Demo() {
  return (
    <Ledger
      caption="Recovered fragments"
      columns={columns}
      rows={finds}
      rowKey={(f) => f.id}
      defaultSort={{ key: 'mass', direction: 'descending' }}
    />
  );
}
