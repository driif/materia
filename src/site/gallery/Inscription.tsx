import { Inscription } from '../../lib/components/Inscription/Inscription';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'inscription',
  title: 'Inscription',
  group: 'Lettering',
  order: 1,
  blurb: 'Headings cut into marble or burned into oak, h1 to h4, with an optional kicker of small carved capitals.',
};

export function Demo() {
  return (
    <div className="demo-stack">
      <Inscription level={2} size="xl" kicker="Fragment XII · Found at the crater rim" lit>
        The stone that fell
      </Inscription>
      <Inscription level={3} size="lg">
        Survey of the outer field
      </Inscription>
      <Inscription level={3}>Strata and their light</Inscription>
      <Inscription level={4} kicker="Appendix">
        Notes on the second fracture
      </Inscription>
    </div>
  );
}
