import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { estaAgotado, type Producto } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { dinero, precio } from '../../lib/formato';
import { precioMinimo } from '../../lib/listar';
import { Enlace } from '../../lib/ruta';
import { rutaTienda } from '../../lib/vistas';
import { BotonAgregar } from './BotonAgregar';
import { Cantidad } from './Cantidad';
import './Compra.css';

/**
 * Presentación, precio, cantidad y botón. La usan la ficha rápida y la página de producto;
 * `completa` agrega el precio grande y, en el celular, una barra fija cuando el botón sale de pantalla.
 */
export function Compra({ producto, completa, children }: { producto: Producto; completa?: boolean; children?: ReactNode }) {
  const { abrir, anunciar } = useInterfaz();
  const unica = producto.presentaciones.length === 1;
  const [elegida, setElegida] = useState<string | null>(unica ? producto.presentaciones[0].id : null);
  const [cantidad, setCantidad] = useState(1);
  const [falta, setFalta] = useState(false);
  const [lejos, setLejos] = useState(false);
  const grupo = useRef<HTMLFieldSetElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const id = useId();
  const variante = producto.presentaciones.find((v) => v.id === elegida) ?? null;
  const agotado = estaAgotado(producto);
  const minimo = precioMinimo(producto);
  const textoPrecio = variante ? precio(variante.precio) : minimo === null ? precio(null) : `Desde ${dinero(minimo)}`;

  useEffect(() => {
    if (!completa || !caja.current) return;
    const o = new IntersectionObserver(([e]) => setLejos(!e.isIntersecting));
    o.observe(caja.current);
    return () => o.disconnect();
  }, [completa, variante?.disponible]);

  const validar = () => {
    if (variante) return true;
    setFalta(true); anunciar('Elige una presentación para agregar el producto.');
    grupo.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
    grupo.current?.querySelector('input')?.focus({ preventScroll: true });
    return false;
  };
  const boton = (texto: string) => <BotonAgregar producto={producto} presentacion={variante} cantidad={cantidad} variante="lima" texto={texto} antes={validar} />;

  return (
    <>
      {completa && <p className="compra__precio">{textoPrecio}</p>}
      {children}
      <fieldset ref={grupo} className="presentaciones" aria-describedby={falta ? id : undefined}>
        <legend>Presentación</legend>
        {producto.presentaciones.map((v) => (
          <label key={v.id} className="presentacion">
            <input type="radio" name={`presentacion-${producto.id}`} value={v.id} checked={v.id === elegida} onChange={() => { setElegida(v.id); setFalta(false); }} />
            <span>{v.nombre}</span>
            <span className="presentacion__estado">{v.disponible ? precio(v.precio) : 'Agotado'}</span>
          </label>
        ))}
        {falta && <p id={id} className="compra__error">Elige una presentación para continuar.</p>}
      </fieldset>
      {variante && !variante.disponible ? (
        <div className="compra__agotado">
          <p>{agotado ? 'Este producto está agotado.' : 'Esta presentación está agotada. Prueba con otra.'}</p>
          {agotado && completa && <Enlace className="boton boton--azul" a={rutaTienda(producto.categoria)}>Ver otros productos</Enlace>}
        </div>
      ) : (
        <div ref={caja} className="compra__botones">
          <Cantidad valor={cantidad} cambiar={setCantidad} de={producto.nombre} />
          {boton('Agregar al carrito')}
        </div>
      )}
      <button type="button" className="enlace" onClick={() => abrir('carrito')}>Ver carrito</button>
      {completa && !agotado && variante?.disponible !== false && (
        <div className="barra-compra" data-visible={lejos || undefined}>
          <p><strong>{producto.nombre}</strong><span>{variante ? `${variante.nombre}, ${textoPrecio}` : textoPrecio}</span></p>
          {boton(variante ? 'Agregar' : 'Elegir')}
        </div>
      )}
    </>
  );
}
