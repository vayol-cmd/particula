import { expect, test } from 'vitest';
import { buscar } from './buscar';
import { agregar, cambiar, contar, enlaceWhatsApp, lineas, mensajePedido, quitar, sanear, subtotal, type Item } from './pedido';

const item = (producto: string, presentacion: string, cantidad = 1): Item => ({ producto, presentacion, cantidad });
const pedido = [item('frasco-tapon', '30-ml'), item('frasco-tapon', '30-ml'), item('frasco-tapon', '60-ml')]
  .reduce(agregar, [] as Item[]);

test('«tapon» sin tilde encuentra el frasco con tapón', () => {
  expect(buscar('tapon').map((p) => p.id)).toContain('frasco-tapon');
  expect(buscar('  TAPÓN vidrio ').map((p) => p.id)).toEqual(['frasco-tapon']);
  expect(buscar('zzz')).toEqual([]);
});
test('dos de 30 ml y uno de 60 ml: tres unidades en dos líneas', () => {
  expect(contar(pedido)).toBe(3);
  expect(pedido).toHaveLength(2);
  expect(subtotal(lineas(pedido))).toBe(180 * 2 + 240);
});
test('cambiar y quitar', () => {
  expect(contar(cambiar(pedido, 'frasco-tapon::30-ml', 5))).toBe(6);
  expect(cambiar(pedido, 'frasco-tapon::30-ml', 0)[0].cantidad).toBe(1);
  expect(quitar(pedido, 'frasco-tapon::60-ml')).toHaveLength(1);
});
test('un precio desconocido deja el total por confirmar', () => {
  const ls = lineas(agregar(pedido, item('niacinamida', '25-g')));
  expect(subtotal(ls)).toBeNull();
  const m = mensajePedido(ls);
  expect(m).toContain('Niacinamida en polvo · 25 g — Precio por confirmar');
  expect(m).toContain('Subtotal de productos: Total por confirmar');
});
test('mensaje completo y enlace', () => {
  const m = mensajePedido(lineas(pedido), false);
  expect(m).toBe(`Hola, partícula. Quisiera realizar este pedido:

• 2 × Frasco azul con tapón de vidrio · 30 ml — $3,60
• 1 × Frasco azul con tapón de vidrio · 60 ml — $2,40

Subtotal de productos: $6,00

¿Me confirman la disponibilidad, el total y las opciones de pago y entrega? Gracias.`);
  expect(mensajePedido(lineas(pedido), true).startsWith('Pedido de prueba\n')).toBe(true);
  expect(decodeURIComponent(enlaceWhatsApp(m).split('?text=')[1])).toBe(m);
  expect(enlaceWhatsApp(m)).toMatch(/^https:\/\/wa\.me\/593991184729\?text=/);
});
test('datos corruptos del navegador se descartan', () => {
  expect(sanear('x')).toEqual([]);
  expect(sanear([null, { producto: 'no-existe', presentacion: 'a', cantidad: 1 }, item('serum-base', '30-ml', 2)])).toEqual([item('serum-base', '30-ml', 2)]);
});
