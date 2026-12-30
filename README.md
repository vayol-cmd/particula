# Partícula · tienda web

Fase 1: Home. React, Vite, TypeScript, CSS propio y GSAP/ScrollTrigger.

```bash
npm install
npm run dev       # edición, http://localhost:5173
npm run build     # versión final en dist/
npm run preview   # ver la versión final, http://localhost:4173
npm test          # carrito, búsqueda y mensaje de WhatsApp
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Número de WhatsApp, modo demostración, políticas, horarios y redes | `src/config/sitio.ts` |
| Textos del Home | `src/config/textos.ts` |
| Productos, precios (en centavos) y presentaciones | `src/datos/catalogo.ts` |
| Fotos de producto | `public/fotos/productos/`, cuadradas; ruta en el campo `imagen` |
| Fotos de categorías y «La ciencia de lo simple» | `public/fotos/` (`-m` es el recorte para móvil) |
| Hero: capas de la foto de la gota | `public/fotos/hero/` y `src/componentes/arte/EscenaHero.tsx` |
| Colores de marca | `src/estilos/marca-colores.css` (copia del kit) |

`Assets/` conserva los originales de marca y fotografía. Está solo en local, fuera del repositorio. La web usa copias en `public/`.

## Publicación

Cada `push` a `main` publica en GitHub Pages (`.github/workflows/publicar.yml`). Con `BASE=/particula/ npm run build` se genera la misma versión en local.

Al cargar el inventario real, cambia `CATALOGO_DE_DEMOSTRACION` a `false`: quita los avisos y «Pedido de prueba» del mensaje.
