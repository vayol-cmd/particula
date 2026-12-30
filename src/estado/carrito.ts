import { useSyncExternalStore } from 'react';
import { agregar, cambiar, quitar, sanear, type Item } from '../lib/pedido';

const LLAVE = 'particula:carrito:v1';
const VACIO: Item[] = [];
let items: Item[] = VACIO;
let leido = false;
const oyentes = new Set<() => void>();
const avisar = () => oyentes.forEach((f) => f());

function leer(): Item[] {
  try { return sanear(JSON.parse(localStorage.getItem(LLAVE) ?? '[]')); } catch { return VACIO; }
}
function guardar(nuevo: Item[]) {
  items = nuevo;
  try { localStorage.setItem(LLAVE, JSON.stringify(nuevo)); } catch { /* sin almacenamiento: queda en memoria */ }
  avisar();
}
function suscribir(f: () => void) {
  oyentes.add(f);
  const otraPestana = (e: StorageEvent) => { if (e.key === LLAVE || e.key === null) { items = leer(); avisar(); } };
  addEventListener('storage', otraPestana);
  return () => { oyentes.delete(f); removeEventListener('storage', otraPestana); };
}
function actual() {
  if (!leido) { leido = true; items = leer(); }
  return items;
}

export const useCarrito = () => useSyncExternalStore(suscribir, actual, () => VACIO);
export const carrito = {
  agregar: (i: Item) => guardar(agregar(actual(), i)),
  cambiar: (k: string, n: number) => guardar(cambiar(actual(), k, n)),
  quitar: (k: string) => guardar(quitar(actual(), k)),
};
