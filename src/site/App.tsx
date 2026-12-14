import { useEffect, useState } from 'react';
import { Button } from '../lib/components/Button/Button';
import { IconButton } from '../lib/components/IconButton/IconButton';
import { Plate } from '../lib/components/Plate/Plate';
import { MoonSign, StarSign, SunSign } from '../lib/core/icons';
import { Piece } from '../lib/core/Piece';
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
  const workbench = entries.find((e) => e.meta.group === 'Workbench')?.meta.id ?? 'top';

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
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero__copy">
              <p className="ma-carved">{oak ? 'Ember Oak' : 'Glacial Marble'}</p>
              <h1 className="ma-inscription hero__title" id="hero-title">
                Living materials
              </h1>
              <p className="ma-text hero__lede">
                Interface pieces cut from marble and oak. Where the material has cracked, light from
                a rare crystal rises through it.
              </p>
              <div className="demo-row">
                <Button variant="awake" size="lg" onClick={() => location.assign(`#${entries[0]?.meta.id ?? 'top'}`)}>
                  Enter the workshop
                </Button>
                <Button variant="rare" icon={<StarSign />} onClick={() => location.assign(`#${workbench}`)}>
                  Workbench
                </Button>
              </div>
            </div>
            <div className="hero__monolith" aria-hidden="true">
              <Piece seed="monolith" aspect={0.55} rough={1.4} depth="lg" fractures={2} reach={2.2} />
            </div>
          </section>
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
