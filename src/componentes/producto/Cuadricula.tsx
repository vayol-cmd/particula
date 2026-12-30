import type { Producto } from '../../datos/catalogo';
import { TarjetaProducto } from './TarjetaProducto';
import './Cuadricula.css';

// la foto se inclina hacia el puntero
const inclinar = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const foto = (e.target as HTMLElement).closest('.producto')?.querySelector<HTMLElement>('.producto__foto');
  if (!foto) return;
  const r = foto.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = Math.min(1, (e.clientY - r.top) / r.height) - 0.5;
  foto.style.setProperty('--ry', `${x * 9}deg`); foto.style.setProperty('--rx', `${-y * 9}deg`);
};
const enderezar = (e: React.PointerEvent<HTMLElement>) => {
  const foto = e.currentTarget.querySelector<HTMLElement>('.producto__foto');
  foto?.style.removeProperty('--rx'); foto?.style.removeProperty('--ry');
};

/** `recortada` oculta la cuarta tarjeta cuando solo caben tres por fila. */
export const Cuadricula = ({ productos, recortada }: { productos: Producto[]; recortada?: boolean }) => (
  <ul className="cuadricula" data-recortada={recortada || undefined}>
    {productos.map((x) => <li key={x.id} data-producto={x.id} onPointerMove={inclinar} onPointerLeave={enderezar}><TarjetaProducto producto={x} /></li>)}
  </ul>
);
