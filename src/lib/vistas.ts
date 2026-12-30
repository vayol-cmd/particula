import { CATEGORIAS, porId, PRODUCTOS, type IdCategoria, type Producto } from '../datos/catalogo';

export type Vista =
  | { tipo: 'inicio' | 'nosotros' | 'contacto' | 'nada' }
  | { tipo: 'tienda'; categoria: IdCategoria | null }
  | { tipo: 'producto'; producto: Producto };

export const rutaTienda = (c: IdCategoria | 'todos' = 'todos') => (c === 'todos' ? '/tienda/' : `/tienda/${c}/`);
export const rutaProducto = (x: Producto) => `/producto/${x.id}/`;

export function vistaDe(ruta: string): Vista {
  const [uno, dos, tres] = ruta.split('/').filter(Boolean);
  if (!uno) return { tipo: 'inicio' };
  if ((uno === 'nosotros' || uno === 'contacto') && !dos) return { tipo: uno };
  if (uno === 'tienda' && !tres) {
    if (!dos) return { tipo: 'tienda', categoria: null };
    const c = CATEGORIAS.find((x) => x.id === dos);
    if (c) return { tipo: 'tienda', categoria: c.id };
  }
  const producto = uno === 'producto' && dos && !tres ? porId.get(dos) : undefined;
  return producto ? { tipo: 'producto', producto } : { tipo: 'nada' };
}

/** Todas las páginas que se guardan como HTML al compilar. */
export const RUTAS = ['/', '/nosotros/', '/contacto/', '/tienda/', ...CATEGORIAS.map((c) => rutaTienda(c.id)), ...PRODUCTOS.map(rutaProducto)];

export function metaDe(v: Vista): { titulo: string; descripcion: string } {
  const general = 'Explora insumos, activos y cosmética. Arma tu pedido y envíalo por WhatsApp.';
  switch (v.tipo) {
    case 'inicio': return { titulo: 'Partícula · Insumos, activos y cosmética', descripcion: general };
    case 'nosotros': return { titulo: 'Nosotros · Partícula', descripcion: 'La ciencia de lo simple: qué es Partícula y cómo trabajamos.' };
    case 'contacto': return { titulo: 'Contacto · Partícula', descripcion: 'Escríbenos por WhatsApp y resolvemos tu consulta.' };
    case 'producto': return { titulo: `${v.producto.nombre} · Partícula`, descripcion: v.producto.descripcion };
    case 'tienda': {
      const c = CATEGORIAS.find((x) => x.id === v.categoria);
      return c ? { titulo: `${c.nombre} · Partícula`, descripcion: c.detalle } : { titulo: 'Tienda · Partícula', descripcion: general };
    }
    default: return { titulo: 'Página no encontrada · Partícula', descripcion: general };
  }
}
