import { useEffect, useState } from 'react';
import { Button } from '../../lib/components/Button/Button';
import { VeinProgress } from '../../lib/components/VeinProgress/VeinProgress';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'vein-progress',
  title: 'VeinProgress',
  group: 'Instruments',
  order: 3,
  blurb: 'A crystal vein through a stone bar: the finished part carries light, the rest is still a dark crack.',
};

export function Demo() {
  const [value, setValue] = useState(38);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setValue((v) => (v >= 100 ? 100 : v + 4)), 220);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (value >= 100) setRunning(false);
  }, [value]);

  return (
    <div className="demo-stack" style={{ maxWidth: '34rem' }}>
      <div className="demo-stack" style={{ gap: '0.8rem' }}>
        <p className="ma-carved">Excavation · {value}%</p>
        <VeinProgress value={value} label="Excavation" seed="vein:dig" />
      </div>
      <div className="demo-row">
        <Button
          variant="awake"
          size="sm"
          onClick={() => {
            if (value >= 100) setValue(0);
            setRunning(true);
          }}
        >
          Dig
        </Button>
        <Button size="sm" onClick={() => (setRunning(false), setValue(0))}>
          Reset
        </Button>
      </div>
      <div className="demo-stack" style={{ gap: '0.8rem' }}>
        <p className="ma-carved">Reading the strata</p>
        <VeinProgress label="Reading the strata" seed="vein:strata" />
      </div>
    </div>
  );
}
