import { useEffect, useState } from 'react';
import { Astrolabe } from '../../lib/components/Astrolabe/Astrolabe';
import { Dial } from '../../lib/components/Dial/Dial';
import type { GalleryEntry } from './types';

export const meta: GalleryEntry = {
  id: 'astrolabe',
  title: 'Astrolabe',
  group: 'Instruments',
  order: 7,
  blurb: 'A decorative instrument of carved rings turning around a crystal; its rule of light points at a value, here the hour.',
};

const now = () => {
  const d = new Date();
  return (d.getHours() * 60 + d.getMinutes()) / (24 * 60);
};

export function Demo() {
  const [live, setLive] = useState(true);
  const [hour, setHour] = useState(() => Math.round(now() * 24));
  const [time, setTime] = useState(now);
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setTime(now()), 30_000);
    return () => clearInterval(id);
  }, [live]);
  const value = live ? time : hour / 24;
  return (
    <div className="demo-row" style={{ gap: '3rem' }}>
      <Astrolabe value={value} label="Hour of the day" />
      <div className="demo-stack" style={{ justifyItems: 'center', gap: '1rem' }}>
        <Dial
          value={live ? Math.round(time * 24) % 24 : hour}
          onChange={(h) => {
            setLive(false);
            setHour(h);
          }}
          max={24}
          label="Set the hour"
          valueText={(h) => `${h} o'clock`}
          seed="dial:hour"
        />
        <p className="ma-carved">{live ? 'Following the hour' : `Set to ${hour}:00`}</p>
      </div>
    </div>
  );
}
