import { useEffect, useState } from 'react';
import { Filters } from './Filters';
import { type Material, MaterialContext, Plate, RuneScale, StoneButton } from './pieces';

export function Lab() {
  const [material, setMaterial] = useState<Material>(() =>
    new URLSearchParams(location.search).get('m') === 'oak' ? 'oak' : 'marble',
  );
  const [level, setLevel] = useState(9);
  useEffect(() => {
    document.documentElement.dataset.material = material;
  }, [material]);
  const marble = material === 'marble';

  return (
    <MaterialContext value={material}>
      <Filters />
      <main className="lab">
        <header className="lab__bar">
          <StoneButton seed="switch" onClick={() => setMaterial(marble ? 'oak' : 'marble')}>
            {marble ? 'Ember Oak' : 'Glacial Marble'}
          </StoneButton>
        </header>

        <Plate seed={`plate-hero-${material}`} className="lab__hero">
          <p className="m-kicker">{marble ? 'Glacial Marble' : 'Ember Oak'}</p>
          <h1 className="m-title">{marble ? 'Carved from living stone' : 'Burned into old oak'}</h1>
          <p className="m-body">
            {marble
              ? 'Every piece is cut from its own slab. Where the stone has cracked, a crystal glows beneath.'
              : 'Every piece is a block of the same tree. Where the wood has split, embers still burn.'}
          </p>
          <div className="lab__row">
            <StoneButton variant="awake">Begin survey</StoneButton>
            <StoneButton>Catalogue</StoneButton>
            <StoneButton variant="rare">{marble ? 'Amethyst' : 'Garnet'}</StoneButton>
            <StoneButton disabled>Sealed</StoneButton>
          </div>
        </Plate>

        <Plate seed={`plate-states-${material}`}>
          <p className="m-kicker">States</p>
          <div className="lab__row">
            <StoneButton seed="state-a">At rest</StoneButton>
            <StoneButton seed="state-b" data-demo="hover">
              Touched
            </StoneButton>
            <StoneButton seed="state-c" data-demo="active">
              Pressed
            </StoneButton>
          </div>
          <p className="m-kicker lab__gap">Rune intensity · {level} of 16</p>
          <RuneScale value={level} onChange={setLevel} />
        </Plate>
      </main>
    </MaterialContext>
  );
}
