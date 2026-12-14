import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './lib/styles/materia.css';
import { App } from './site/App';
import './site/site.css';

// Every component stylesheet, so a new component shows up without touching a shared file.
import.meta.glob('./lib/components/*/*.css', { eager: true });

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
