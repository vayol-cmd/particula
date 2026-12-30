// Inserta el HTML del Home en dist/index.html: el contenido se ve sin esperar a JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { generar } from '../.ssr/entrada-servidor.js';

const ruta = new URL('../dist/index.html', import.meta.url);
const html = await readFile(ruta, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Falta la marca <!--app--> en index.html');
await writeFile(ruta, html.replace('<!--app-->', generar));
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
