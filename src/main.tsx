import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Lab } from './lab/Lab';
import './lab/lab.css';
import './lab/layout.css';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Lab />
  </StrictMode>,
);
