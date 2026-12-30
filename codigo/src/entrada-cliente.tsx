import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { iniciarNavegacion } from './lib/ruta';

const restaurar = iniciarNavegacion();
const raiz = document.getElementById('raiz')!;
const app = <StrictMode><App /></StrictMode>;
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
// al recargar, vuelve al punto de lectura cuando la página ya tiene su alto final
requestAnimationFrame(() => requestAnimationFrame(restaurar));
