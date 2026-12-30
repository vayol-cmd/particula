import { CATALOGO_DE_DEMOSTRACION, WHATSAPP_NUMBER } from '../config/sitio';
import { porId, type Presentacion, type Producto } from '../datos/catalogo';
import { dinero, precio } from './formato';

/** Lo que se guarda: una entrada por producto y presentación. */
export type Item = { producto: string; presentacion: string; cantidad: number };
export type Linea = Item & { clave: string; datos: Producto; variante: Presentacion; importe: number | null };

export const MAXIMO = 99;
export const clave = (i: Pick<Item, 'producto' | 'presentacion'>) => `${i.producto}::${i.presentacion}`;
const limitar = (n: number) => Math.min(MAXIMO, Math.max(1, Math.round(n)));

export function agregar(items: Item[], nuevo: Item): Item[] {
  const k = clave(nuevo);
  return items.some((i) => clave(i) === k)
    ? items.map((i) => (clave(i) === k ? { ...i, cantidad: limitar(i.cantidad + nuevo.cantidad) } : i))
    : [...items, { ...nuevo, cantidad: limitar(nuevo.cantidad) }];
}
export const cambiar = (items: Item[], k: string, cantidad: number) =>
  items.map((i) => (clave(i) === k ? { ...i, cantidad: limitar(cantidad) } : i));
export const quitar = (items: Item[], k: string) => items.filter((i) => clave(i) !== k);
export const contar = (items: Item[]) => items.reduce((n, i) => n + i.cantidad, 0);

/** Descarta lo que no exista en el catálogo o venga corrupto del navegador. */
export function sanear(dato: unknown): Item[] {
  if (!Array.isArray(dato)) return [];
  return dato.reduce<Item[]>((lista, i) => {
    const valido = i && Number.isFinite(i.cantidad) && i.cantidad > 0
      && porId.get(i.producto)?.presentaciones.some((v) => v.id === i.presentacion);
    return valido ? agregar(lista, { producto: i.producto, presentacion: i.presentacion, cantidad: i.cantidad }) : lista;
  }, []);
}

export function lineas(items: Item[]): Linea[] {
  return items.flatMap((i) => {
    const datos = porId.get(i.producto);
    const variante = datos?.presentaciones.find((v) => v.id === i.presentacion);
    if (!datos || !variante) return [];
    return [{ ...i, clave: clave(i), datos, variante, importe: variante.precio === null ? null : variante.precio * i.cantidad }];
  });
}

/** `null` si alguna línea no tiene precio: el total queda por confirmar. */
export function subtotal(ls: Linea[]): number | null {
  return ls.reduce<number | null>((t, l) => (t === null || l.importe === null ? null : t + l.importe), 0);
}
export const textoTotal = (total: number | null) => (total === null ? 'Total por confirmar' : dinero(total));

export function mensajePedido(ls: Linea[], demo = CATALOGO_DE_DEMOSTRACION): string {
  return [
    ...(demo ? ['Pedido de prueba', ''] : []),
    'Hola, partícula. Quisiera realizar este pedido:', '',
    ...ls.map((l) => `• ${l.cantidad} × ${l.datos.nombre} · ${l.variante.nombre} — ${precio(l.importe)}`), '',
    `Subtotal de productos: ${textoTotal(subtotal(ls))}`, '',
    '¿Me confirman la disponibilidad, el total y las opciones de pago y entrega? Gracias.',
  ].join('\n');
}

export const enlaceWhatsApp = (mensaje: string) => 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(mensaje);
export const CONSULTA_GENERAL = 'Hola, partícula. Tengo una consulta.';
