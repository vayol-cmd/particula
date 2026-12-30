import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { fijarRutaServidor } from './lib/ruta';
import { metaDe, RUTAS, vistaDe } from './lib/vistas';

export { RUTAS };
export function generar(ruta: string) {
  fijarRutaServidor(ruta);
  return { ...metaDe(vistaDe(ruta)), html: renderToString(<StrictMode><App /></StrictMode>) };
}
