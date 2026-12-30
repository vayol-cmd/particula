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
  /** Foto grande y segunda foto de la ficha. */
  galeria: [string, string];
  /** Características verificables. Las secciones vacías no se muestran. */
  detalles: [nombre: string, valor: string][];
  uso?: string;
  precauciones?: string;
};

export const CATEGORIAS: { id: IdCategoria; nombre: string; detalle: string }[] = [
  { id: 'insumos', nombre: 'Insumos', detalle: 'Frascos, tapas y tarros para envasar.' },
  { id: 'activos', nombre: 'Activos', detalle: 'Ingredientes líquidos y en polvo.' },
  { id: 'cosmetica', nombre: 'Cosmética', detalle: 'Cremas y sérums listos para usar.' },
];

const p = (id: string, precio: number | null, disponible = true, nombre = id.replace('-', ' ')): Presentacion =>
  ({ id, nombre, precio, disponible });

const fotos = (id: string) => {
  const f = (sufijo: string) => publico(`/fotos/productos/${id}${sufijo}.webp`);
  return { imagen: f(''), galeria: [f('-g'), f('-2')] as [string, string] };
};

export const PRODUCTOS: Producto[] = [
  {
    id: 'glicerina', nombre: 'Glicerina vegetal', categoria: 'activos', ...fotos('glicerina'),
    descripcion: 'Líquido transparente y viscoso, soluble en agua.',
    detalles: [['Aspecto', 'Líquido transparente y viscoso'], ['Solubilidad', 'En agua'], ['Envase', 'Frasco transparente con tapa blanca']],
    presentaciones: [p('120-ml', 350), p('250-ml', 590), p('500-ml', 980, false)],
  },
  {
    id: 'acido-hialuronico', nombre: 'Ácido hialurónico', categoria: 'activos', ...fotos('acido-hialuronico'),
    descripcion: 'Frasco azul con gotero.',
    detalles: [['Envase', 'Frasco azul'], ['Tapa', 'Gotero blanco']],
    presentaciones: [p('30-ml', 980)],
  },
  {
    id: 'vitamina-e', nombre: 'Vitamina E', categoria: 'activos', ...fotos('vitamina-e'),
    descripcion: 'Líquido dorado en frasco transparente con gotero.',
    detalles: [['Aspecto', 'Líquido dorado'], ['Envase', 'Frasco transparente con gotero']],
    presentaciones: [p('30-ml', null)],
  },
  {
    id: 'aceite-almendras', nombre: 'Aceite de almendras', categoria: 'activos', ...fotos('aceite-almendras'),
    descripcion: 'Frasco azul con tapa rosca.',
    detalles: [['Envase', 'Frasco azul'], ['Tapa', 'Rosca azul']],
    presentaciones: [p('100-ml', null)],
  },
  {
    id: 'crema-base', nombre: 'Crema base', categoria: 'cosmetica', ...fotos('crema-base'),
    descripcion: 'Crema blanca de textura densa, en tarro de vidrio.',
    detalles: [['Aspecto', 'Crema blanca'], ['Textura', 'Densa'], ['Envase', 'Tarro de vidrio']],
    presentaciones: [p('100-g', 750)],
  },
  {
    id: 'serum-base', nombre: 'Sérum base', categoria: 'cosmetica', ...fotos('serum-base'),
    descripcion: 'Textura ligera en frasco azul con gotero.',
    detalles: [['Textura', 'Ligera'], ['Envase', 'Frasco azul con gotero']],
    presentaciones: [p('30-ml', 890)],
  },
  {
    id: 'gel-base', nombre: 'Gel base', categoria: 'cosmetica', ...fotos('gel-base'),
    descripcion: 'Gel transparente y denso.',
    detalles: [['Aspecto', 'Gel transparente'], ['Textura', 'Densa']],
    presentaciones: [p('100-g', 690)],
  },
  {
    id: 'frasco-tapon', nombre: 'Frasco azul con tapón de vidrio', categoria: 'insumos', ...fotos('frasco-tapon'),
    descripcion: 'Frasco de vidrio azul con cuello ancho y tapón de vidrio.',
    detalles: [['Material', 'Vidrio azul'], ['Cuello', 'Ancho'], ['Cierre', 'Tapón de vidrio']],
    presentaciones: [p('30-ml', 180), p('60-ml', 240)],
  },
  {
    id: 'frasco-gotero', nombre: 'Frasco gotero azul', categoria: 'insumos', ...fotos('frasco-gotero'),
    descripcion: 'Vidrio azul con rosca y gotero transparente.',
    detalles: [['Material', 'Vidrio azul'], ['Cuello', 'Con rosca'], ['Cierre', 'Gotero transparente']],
    presentaciones: [p('30-ml', 220, false)],
  },
  {
    id: 'tarro-vidrio', nombre: 'Tarro de vidrio con tapa', categoria: 'insumos', ...fotos('tarro-vidrio'),
    descripcion: 'Vidrio esmerilado de boca ancha con tapa blanca.',
    detalles: [['Material', 'Vidrio esmerilado'], ['Boca', 'Ancha'], ['Cierre', 'Tapa blanca']],
    presentaciones: [p('50-g', 195), p('100-g', 260)],
  },
  {
    id: 'niacinamida', nombre: 'Niacinamida en polvo', categoria: 'activos', ...fotos('niacinamida'),
    descripcion: 'Polvo blanco fino, soluble en agua.',
    detalles: [['Aspecto', 'Polvo blanco fino'], ['Solubilidad', 'En agua']],
    presentaciones: [p('25-g', null)],
  },
];

export const porId = new Map(PRODUCTOS.map((x) => [x.id, x]));
export const nombreCategoria = (id: IdCategoria) => CATEGORIAS.find((c) => c.id === id)!.nombre;
export const estaAgotado = (x: Producto) => x.presentaciones.every((v) => !v.disponible);
