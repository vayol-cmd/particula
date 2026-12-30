import { useEffect, useState } from 'react';
import type { Presentacion, Producto } from '../../datos/catalogo';
import { carrito } from '../../estado/carrito';
import { useInterfaz } from '../../estado/interfaz';
import { unidades } from '../../lib/formato';
import { Gota } from '../base/Gota';
import { Icono } from '../base/Icono';

export function BotonAgregar({ producto, presentacion, cantidad = 1, variante = 'azul', texto = 'Agregar', antes }: {
  producto: Producto; presentacion: Presentacion | null; cantidad?: number; variante?: 'azul' | 'lima'; texto?: string;
  /** Validación previa: si devuelve `false`, no se agrega. */
  antes?: () => boolean;
}) {
  const { anunciar } = useInterfaz();
  const [veces, setVeces] = useState(0);
  const [hecho, setHecho] = useState(false);

  useEffect(() => {
    if (!veces) return;
    const t = setTimeout(() => setHecho(false), 1600);
    return () => clearTimeout(t);
  }, [veces]);

  const pulsar = () => {
    if (antes?.() === false || !presentacion) return;
    carrito.agregar({ producto: producto.id, presentacion: presentacion.id, cantidad });
    setHecho(true); setVeces((n) => n + 1);
    anunciar(`Agregado al carrito: ${unidades(cantidad)} de ${producto.nombre}, ${presentacion.nombre}.`);
  };
  return (
    <button type="button" className={`boton boton--${variante} boton--agregar`} data-hecho={hecho || undefined} onClick={pulsar}>
      <span className="boton__cara">{texto}<span className="solo-lector"> {producto.nombre}</span></span>
      <span className="boton__cara boton__cara--hecho" aria-hidden="true">Agregado<Icono nombre="listo" tamano={20} /></span>
      {hecho && <Gota key={veces} className="boton__gota" />}
    </button>
  );
}
