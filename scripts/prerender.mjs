// Guarda un HTML completo por página: el contenido se ve sin esperar a JavaScript
// y cada dirección se puede recargar o compartir en un servidor de archivos estáticos.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { generar, RUTAS } from '../.ssr/entrada-servidor.js';

const dist = new URL('../dist/', import.meta.url);
const plantilla = await readFile(new URL('index.html', dist), 'utf8');
for (const marca of ['<!--app-->', '<title>', 'name="description"']) if (!plantilla.includes(marca)) throw new Error(`Falta ${marca} en index.html`);

const pagina = (ruta) => {
  const { titulo, descripcion, html } = generar(ruta);
  return plantilla
    .replace(/<title>.*?<\/title>/, () => `<title>${titulo}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + descripcion)
    .replace('<!--app-->', () => html);
};
for (const ruta of RUTAS) {
  const carpeta = new URL(`.${ruta}`, dist);
  await mkdir(carpeta, { recursive: true });
  await writeFile(new URL('index.html', carpeta), pagina(ruta));
}
await writeFile(new URL('404.html', dist), pagina('/404/'));
await rm(new URL('../.ssr', import.meta.url), { recursive: true });
console.log(`${RUTAS.length} páginas y 404.html`);
