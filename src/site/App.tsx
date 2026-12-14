import { useEffect, useState } from 'react';
import { IconButton } from '../lib/components/IconButton/IconButton';
import { Plate } from '../lib/components/Plate/Plate';
import { MoonSign, SunSign } from '../lib/core/icons';
import { type Material, MateriaRoot } from '../lib/core/material';
import { GROUPS, type GalleryModule } from './gallery/types';

const modules = Object.values(
  import.meta.glob<GalleryModule>('./gallery/*.tsx', { eager: true }),
).filter((m) => m.meta && m.Demo);
const entries = modules.sort(
  (a, b) =>
    GROUPS.indexOf(a.meta.group) - GROUPS.indexOf(b.meta.group) || a.meta.order - b.meta.order,
);

function initialMaterial(): Material {
  const q = new URLSearchParams(location.search).get('m');
  if (q === 'oak' || q === 'marble') return q;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'oak' : 'marble';
}

export function App() {
  const [material, setMaterial] = useState<Material>(initialMaterial);
  useEffect(() => {
    document.documentElement.dataset.material = material;
  }, [material]);
  const oak = material === 'oak';

  return (
    <MateriaRoot material={material} className="site">
      <header className="site__bar">
        <a className="site__mark ma-carved" href="#top">
          Materia
        </a>
        <IconButton
          label={oak ? 'Glacial Marble' : 'Ember Oak'}
          icon={oak ? <SunSign /> : <MoonSign />}
          onClick={() => setMaterial(oak ? 'marble' : 'oak')}
        />
      </header>

      <div className="site__layout" id="top">
        <nav className="site__nav" aria-label="Components">
          {GROUPS.map((group) => {
            const inGroup = entries.filter((e) => e.meta.group === group);
            if (!inGroup.length) return null;
            return (
              <div key={group} className="site__nav-group">
                <p className="ma-carved site__nav-title">{group}</p>
                {inGroup.map(({ meta }) => (
                  <a key={meta.id} href={`#${meta.id}`} className="site__nav-link">
                    {meta.title}
                  </a>
                ))}
              </div>
            );
          })}
        </nav>

        <main className="site__main">
          <div className="site__intro">
            <p className="ma-carved">{oak ? 'Ember Oak' : 'Glacial Marble'}</p>
            <h1 className="ma-inscription">Living materials</h1>
            <p className="ma-text site__lede">
              Interface pieces cut from marble and oak. Where the material has cracked, light from a
              rare crystal rises through it.
            </p>
          </div>
          {entries.map(({ meta, Demo }) => (
            <Plate key={meta.id} seed={`gallery:${meta.id}`} id={meta.id} className="site__section">
              <p className="ma-carved site__group">{meta.group}</p>
              <h2 className="site__title">{meta.title}</h2>
              <p className="ma-text site__blurb">{meta.blurb}</p>
              <div className="site__demo">
                <Demo />
              </div>
            </Plate>
          ))}
        </main>
      </div>
    </MateriaRoot>
  );
}
