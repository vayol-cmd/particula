# Partícula · tienda web

Home, tienda por categorías, ficha de producto, Nosotros y Contacto. React, Vite, TypeScript, CSS propio y GSAP/ScrollTrigger.

```bash
npm install
npm run dev       # edición, http://localhost:5173
npm run build     # versión final en dist/
npm run preview   # ver la versión final, http://localhost:4173
npm test          # carrito, búsqueda, filtros, rutas y mensaje de WhatsApp
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Número de WhatsApp, modo demostración, políticas, horarios y redes | `src/config/sitio.ts` |
| Textos de todas las páginas | `src/config/textos.ts` |
| Productos, precios (en centavos) y presentaciones | `src/datos/catalogo.ts` |
| Fotos de producto | `public/fotos/productos/`: `id.webp` cuadrada para la lista, `id-g.webp` e `id-2.webp` (4:3) para la ficha |
| Características, uso y precauciones de la ficha | `detalles`, `uso` y `precauciones` en `src/datos/catalogo.ts`; lo vacío no se muestra |
| Fotos de categorías y «La ciencia de lo simple» | `public/fotos/` (`-m` es el recorte para móvil) |
| Hero: capas de la foto de la gota | `public/fotos/hero/` y `src/componentes/arte/EscenaHero.tsx` |
| Colores de marca | `src/estilos/marca-colores.css` (copia del kit) |

## Páginas

| Dirección | Página |
| --- | --- |
| `/` | Home |
| `/tienda/`, `/tienda/insumos/`, `/tienda/activos/`, `/tienda/cosmetica/` | Tienda; admite `?q=`, `presentacion`, `orden` y `ver` |
| `/producto/<id>/` | Ficha de cada producto del catálogo |
| `/nosotros/`, `/contacto/` | Marca y consultas |

Las rutas están en `src/lib/vistas.ts`. Al compilar se guarda un HTML por página y un `404.html`, así que cada dirección se puede recargar y compartir.

`Assets/` conserva los originales de marca y fotografía. Está solo en local, fuera del repositorio. La web usa copias en `public/`.

## Publicación

GitHub Pages sirve la rama `gh-pages`, que contiene el sitio compilado. En Settings > Pages debe quedar elegida esa rama con la carpeta `/ (root)`; `main` tiene el código fuente y se vería en blanco. Para actualizarla: `BASE=/particula/ npm run build` y subir el contenido de `dist/` a `gh-pages`. El flujo `publicar.yml` hace lo mismo a mano si se cambia la fuente a GitHub Actions.

Al cargar el inventario real, cambia `CATALOGO_DE_DEMOSTRACION` a `false`: quita los avisos y «Pedido de prueba» del mensaje.
