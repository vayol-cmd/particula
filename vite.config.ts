import { existsSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** La vista previa responde como el servidor publicado: 404.html en las direcciones que no existen. */
const pagina404: Plugin = {
  name: 'pagina-404',
  configurePreviewServer(s) {
    return () => {
      s.middlewares.use((req, res, seguir) => {
        // Vite ya convirtió /tienda/ en /tienda/index.html si existe
        const ruta = req.url!.split('?')[0];
        if (ruta.endsWith('.html') && existsSync(`dist${ruta}`)) return seguir();
        if (existsSync(`dist${ruta}/index.html`)) { res.writeHead(301, { Location: `${ruta}/` }); return res.end(); }
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(readFileSync('dist/404.html'));
      });
    };
  },
};

export default defineConfig(({ isPreview }) => ({
  // el código vive en codigo/; la raíz del repositorio contiene el sitio compilado
  root: 'codigo',
  build: { outDir: '../dist', emptyOutDir: true, assetsDir: 'estatico' },
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), pagina404],
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
}));
