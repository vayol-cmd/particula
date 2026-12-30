import { PRODUCTOS, type IdCategoria, type Producto } from '../datos/catalogo';
import { buscar } from './buscar';

export const ORDENES = [
  { id: '', nombre: 'Orden de la tienda' },
  { id: 'nombre', nombre: 'Nombre, de la A a la Z' },
  { id: 'precio', nombre: 'Precio, de menor a mayor' },
  { id: 'precio-mayor', nombre: 'Precio, de mayor a menor' },
] as const;

export const precioMinimo = (x: Producto) => {
  const n = x.presentaciones.flatMap((v) => (v.precio === null ? [] : [v.precio]));
  return n.length ? Math.min(...n) : null;
};
/** Los productos sin precio van al final en los dos sentidos. */
const porPrecio = (signo: 1 | -1) => (a: Producto, b: Producto) => {
  const x = precioMinimo(a), y = precioMinimo(b);
  if (x === null || y === null) return Number(x === null) - Number(y === null);
  return (x - y) * signo;
};

export function listar({ categoria, texto = '', presentacion = '', orden = '' }: { categoria: IdCategoria | null; texto?: string; presentacion?: string; orden?: string }) {
  const base = (texto.trim() ? buscar(texto) : PRODUCTOS).filter((x) => !categoria || x.categoria === categoria);
  const lista = base.filter((x) => !presentacion || x.presentaciones.some((v) => v.id === presentacion));
  if (orden === 'nombre') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  if (orden === 'precio') lista.sort(porPrecio(1));
  if (orden === 'precio-mayor') lista.sort(porPrecio(-1));
  return lista;
}

/** Presentaciones de una categoría, de menor a mayor y primero los volúmenes. */
export function presentacionesDe(categoria: IdCategoria | null) {
  const mapa = new Map(PRODUCTOS.filter((x) => !categoria || x.categoria === categoria).flatMap((x) => x.presentaciones.map((v) => [v.id, v.nombre] as const)));
  const peso = (n: string) => (n.endsWith('ml') ? 0 : 1e6) + parseFloat(n);
  return [...mapa].map(([id, nombre]) => ({ id, nombre })).sort((a, b) => peso(a.nombre) - peso(b.nombre));
}

export function relacionados(x: Producto, cuantos = 4) {
  const otros = PRODUCTOS.filter((o) => o.id !== x.id);
  return [...otros.filter((o) => o.categoria === x.categoria), ...otros.filter((o) => o.categoria !== x.categoria)].slice(0, cuantos);
}
