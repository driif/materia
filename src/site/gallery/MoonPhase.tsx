import { useState } from 'react';
import { Dial } from '../../lib/components/Dial/Dial';
import { MoonPhase, PHASE_NAMES } from '../../lib/components/MoonPhase/MoonPhase';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'moon-phase',
  title: 'MoonPhase',
  group: 'Instruments',
  order: 4,
  blurb: 'A stone disc lit from inside in the shape of a lunar phase; give it onChange and the eight phases can be picked below it.',
};

const DAYS = 28;

export function Demo() {
  const [day, setDay] = useState(10);
  const phase = day / DAYS;
  return (
    <div className="demo-row" style={{ gap: '3rem', alignItems: 'flex-start' }}>
      <div className="demo-stack" style={{ justifyItems: 'center', gap: '1rem' }}>
        <MoonPhase phase={phase} onChange={(p) => setDay(Math.round(p * DAYS))} label="Moon tonight" />
        <p className="ma-carved">{PHASE_NAMES[Math.round(phase * 8) % 8]}</p>
      </div>
      <div className="demo-stack" style={{ justifyItems: 'center', gap: '1rem' }}>
        <Dial
          value={day}
          onChange={setDay}
          max={DAYS}
          label="Day of the lunar month"
          valueText={(v) => `Day ${v}`}
          seed="dial:moon"
        />
        <p className="ma-carved">Day {day} of {DAYS}</p>
      </div>
    </div>
  );
}
