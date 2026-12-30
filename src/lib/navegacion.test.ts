import { expect, test } from 'vitest';
import { PRODUCTOS } from '../datos/catalogo';
import { listar, presentacionesDe, relacionados } from './listar';
import { metaDe, RUTAS, vistaDe } from './vistas';

const ids = (l: { id: string }[]) => l.map((x) => x.id);

test('cada ruta publicada tiene página y título propio', () => {
  expect(RUTAS.every((r) => vistaDe(r).tipo !== 'nada')).toBe(true);
  expect(new Set(RUTAS.map((r) => metaDe(vistaDe(r)).titulo)).size).toBe(RUTAS.length);
  for (const r of ['/x/', '/tienda/x/', '/producto/x/', '/producto/', '/tienda/insumos/x/', '/nosotros/x/']) expect(vistaDe(r).tipo).toBe('nada');
});
test('filtros combinados', () => {
  expect(ids(listar({ categoria: 'insumos', presentacion: '30-ml' }))).toEqual(['frasco-tapon', 'frasco-gotero']);
  expect(ids(listar({ categoria: 'insumos', texto: 'TAPÓN' }))).toEqual(['frasco-tapon']);
  expect(listar({ categoria: 'cosmetica', texto: 'glicerina' })).toEqual([]);
});
test('orden por precio deja al final los que no tienen precio y no altera el catálogo', () => {
  const antes = ids(PRODUCTOS);
  const sube = listar({ categoria: null, orden: 'precio' }), baja = listar({ categoria: null, orden: 'precio-mayor' });
  expect(sube[0].id).toBe('frasco-tapon');
  expect(baja[0].id).toBe('acido-hialuronico');
  for (const l of [sube, baja]) expect(l.slice(-3).every((x) => x.presentaciones[0].precio === null)).toBe(true);
  expect(ids(PRODUCTOS)).toEqual(antes);
});
test('presentaciones ordenadas y relacionados', () => {
  expect(presentacionesDe('insumos').map((x) => x.nombre)).toEqual(['30 ml', '60 ml', '50 g', '100 g']);
  const r = relacionados(PRODUCTOS[0]);
  expect(r).toHaveLength(4);
  expect(r.every((x) => x.categoria === 'activos' && x.id !== 'glicerina')).toBe(true);
});
