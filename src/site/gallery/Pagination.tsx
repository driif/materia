import { useState } from 'react';
import { Pagination } from '../../lib/components/Pagination/Pagination';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'pagination',
  title: 'Pagination',
  group: 'Navigation',
  order: 3,
  blurb: 'Numbered pebbles with carved numerals; the current page holds light in its carving.',
};

export function Demo() {
  const [page, setPage] = useState(6);
  const [short, setShort] = useState(1);
  return (
    <div className="demo-stack">
      <Pagination page={page} count={24} onChange={setPage} label="Catalogue pages" />
      <Pagination page={short} count={4} onChange={setShort} label="Specimen pages" />
    </div>
  );
}
