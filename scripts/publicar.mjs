// Deja el sitio compilado en la raíz del repositorio, que es lo que sirve GitHub Pages desde `main`.
// Después vuelve a compilar dist/ para verlo en local.
import { execSync } from 'node:child_process';
import { cp, readdir, rm, writeFile } from 'node:fs/promises';

const raiz = new URL('../', import.meta.url);
const compilar = (BASE) => execSync('npm run build', { cwd: raiz, stdio: 'inherit', env: { ...process.env, BASE } });

// lo único que este guion puede reemplazar en la raíz
const PUBLICO = ['index.html', '404.html', 'estatico', 'fotos', 'marca', 'tienda', 'producto', 'nosotros', 'contacto',
  'favicon.svg', 'favicon.ico', 'favicon-16.png', 'favicon-32.png', 'favicon-512.png', 'apple-touch-icon.png'];

compilar('/particula/');
const nuevos = await readdir(new URL('dist/', raiz));
const ajenos = nuevos.filter((n) => !PUBLICO.includes(n) && n !== '.DS_Store');
if (ajenos.length) throw new Error(`Agrega a PUBLICO: ${ajenos.join(', ')}`);
for (const n of PUBLICO) {
  await rm(new URL(n, raiz), { recursive: true, force: true });
  if (nuevos.includes(n)) await cp(new URL(`dist/${n}`, raiz), new URL(n, raiz), { recursive: true, filter: (r) => !r.endsWith('.DS_Store') });
}
await writeFile(new URL('.nojekyll', raiz), '');
compilar('/');
console.log('Sitio listo en la raíz. Falta: git add -A, commit y push a main.');
