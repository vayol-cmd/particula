/** Ruta de un archivo de `public/`. Respeta la carpeta donde se publique el sitio (`/` o `/particula/`). */
export const publico = (ruta: string) => import.meta.env.BASE_URL + ruta.replace(/^\//, '');
