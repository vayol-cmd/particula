import { publico } from '../lib/publico';

/**
 * Catálogo de demostración. Los precios van en centavos de USD;
 * `null` significa «Precio por confirmar».
 */
export type IdCategoria = 'insumos' | 'activos' | 'cosmetica';

export type Presentacion = { id: string; nombre: string; precio: number | null; disponible: boolean };

export type Producto = {
  id: string;
  nombre: string;
  categoria: IdCategoria;
  descripcion: string;
  /** Fotografía 1:1 cuadrada. */
  imagen: string;
  presentaciones: Presentacion[];
};

export const CATEGORIAS: { id: IdCategoria; nombre: string; detalle: string }[] = [
  { id: 'insumos', nombre: 'Insumos', detalle: 'Frascos, tapas y tarros para envasar.' },
  { id: 'activos', nombre: 'Activos', detalle: 'Ingredientes líquidos y en polvo.' },
  { id: 'cosmetica', nombre: 'Cosmética', detalle: 'Cremas y sérums listos para usar.' },
];

const p = (id: string, precio: number | null, disponible = true, nombre = id.replace('-', ' ')): Presentacion =>
  ({ id, nombre, precio, disponible });

export const PRODUCTOS: Producto[] = [
  {
    id: 'glicerina', nombre: 'Glicerina vegetal', categoria: 'activos', imagen: publico('/fotos/productos/glicerina.webp'),
    descripcion: 'Líquido transparente y viscoso, soluble en agua.',
    presentaciones: [p('120-ml', 350), p('250-ml', 590), p('500-ml', 980, false)],
  },
  {
    id: 'acido-hialuronico', nombre: 'Ácido hialurónico', categoria: 'activos', imagen: publico('/fotos/productos/acido-hialuronico.webp'),
    descripcion: 'Frasco azul con gotero.',
    presentaciones: [p('30-ml', 980)],
  },
  {
    id: 'vitamina-e', nombre: 'Vitamina E', categoria: 'activos', imagen: publico('/fotos/productos/vitamina-e.webp'),
    descripcion: 'Líquido dorado en frasco transparente con gotero.',
    presentaciones: [p('30-ml', null)],
  },
  {
    id: 'aceite-almendras', nombre: 'Aceite de almendras', categoria: 'activos', imagen: publico('/fotos/productos/aceite-almendras.webp'),
    descripcion: 'Frasco azul con tapa rosca.',
    presentaciones: [p('100-ml', null)],
  },
  {
    id: 'crema-base', nombre: 'Crema base', categoria: 'cosmetica', imagen: publico('/fotos/productos/crema-base.webp'),
    descripcion: 'Crema blanca de textura densa, en tarro de vidrio.',
    presentaciones: [p('100-g', 750)],
  },
  {
    id: 'serum-base', nombre: 'Sérum base', categoria: 'cosmetica', imagen: publico('/fotos/productos/serum-base.webp'),
    descripcion: 'Textura ligera en frasco azul con gotero.',
    presentaciones: [p('30-ml', 890)],
  },
  {
    id: 'gel-base', nombre: 'Gel base', categoria: 'cosmetica', imagen: publico('/fotos/productos/gel-base.webp'),
    descripcion: 'Gel transparente y denso.',
    presentaciones: [p('100-g', 690)],
  },
  {
    id: 'frasco-tapon', nombre: 'Frasco azul con tapón de vidrio', categoria: 'insumos', imagen: publico('/fotos/productos/frasco-tapon.webp'),
    descripcion: 'Frasco de vidrio azul con cuello ancho y tapón de vidrio.',
    presentaciones: [p('30-ml', 180), p('60-ml', 240)],
  },
  {
    id: 'frasco-gotero', nombre: 'Frasco gotero azul', categoria: 'insumos', imagen: publico('/fotos/productos/frasco-gotero.webp'),
    descripcion: 'Vidrio azul con rosca y gotero transparente.',
    presentaciones: [p('30-ml', 220, false)],
  },
  {
    id: 'tarro-vidrio', nombre: 'Tarro de vidrio con tapa', categoria: 'insumos', imagen: publico('/fotos/productos/tarro-vidrio.webp'),
    descripcion: 'Vidrio esmerilado de boca ancha con tapa blanca.',
    presentaciones: [p('50-g', 195), p('100-g', 260)],
  },
  {
    id: 'niacinamida', nombre: 'Niacinamida en polvo', categoria: 'activos', imagen: publico('/fotos/productos/niacinamida.webp'),
    descripcion: 'Polvo blanco fino, soluble en agua.',
    presentaciones: [p('25-g', null)],
  },
];

export const porId = new Map(PRODUCTOS.map((x) => [x.id, x]));
export const nombreCategoria = (id: IdCategoria) => CATEGORIAS.find((c) => c.id === id)!.nombre;
export const estaAgotado = (x: Producto) => x.presentaciones.every((v) => !v.disponible);
