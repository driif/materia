import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './lib/styles/materia.css';
import './site/componentStyles';
import { App } from './site/App';
import './site/site.css';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
