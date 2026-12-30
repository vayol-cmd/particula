import { useEffect, useRef, useState } from 'react';
import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { nombreCategoria, type Producto } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { precio } from '../../lib/formato';
import { Panel } from '../base/Panel';
import { BotonAgregar } from './BotonAgregar';
import { Cantidad } from './Cantidad';
import { ImagenProducto } from './ImagenProducto';
import './Opciones.css';

/** Ficha rápida del Home. La ficha completa llega con las páginas internas. */
export function Opciones() {
  const { panel, producto, cerrar } = useInterfaz();
  return (
    <Panel abierto={panel === 'opciones'} cerrar={cerrar} titulo={producto?.nombre ?? 'Producto'} lado="centro">
      {producto && <Contenido key={producto.id} producto={producto} />}
    </Panel>
  );
}

function Contenido({ producto }: { producto: Producto }) {
  const { abrir, anunciar } = useInterfaz();
  const unica = producto.presentaciones.length === 1;
  const [elegida, setElegida] = useState<string | null>(unica ? producto.presentaciones[0].id : null);
  const [cantidad, setCantidad] = useState(1);
  const [falta, setFalta] = useState(false);
  const grupo = useRef<HTMLFieldSetElement>(null);
  const variante = producto.presentaciones.find((v) => v.id === elegida) ?? null;
  const agotada = variante !== null && !variante.disponible;

  useEffect(() => { if (variante) setFalta(false); }, [variante]);

  const validar = () => {
    if (variante) return true;
    setFalta(true); anunciar('Elige una presentación para agregar el producto.');
    grupo.current?.querySelector('input')?.focus();
    return false;
  };

  return (
    <div className="panel__cuerpo ficha">
      <div className="ficha__foto"><ImagenProducto producto={producto} /></div>
      <div className="ficha__datos">
        <p>{nombreCategoria(producto.categoria)}</p>
        <p className="ficha__descripcion">{producto.descripcion}</p>
        <fieldset ref={grupo} className="presentaciones" aria-describedby={falta ? 'falta-presentacion' : undefined}>
          <legend>Presentación</legend>
          {producto.presentaciones.map((v) => (
            <label key={v.id} className="presentacion">
              <input type="radio" name={`presentacion-${producto.id}`} value={v.id} checked={v.id === elegida} onChange={() => setElegida(v.id)} />
              <span>{v.nombre}</span>
              <span className="presentacion__estado">{v.disponible ? precio(v.precio) : 'Agotado'}</span>
            </label>
          ))}
          {falta && <p id="falta-presentacion" className="ficha__error">Elige una presentación para continuar.</p>}
        </fieldset>
        {agotada ? (
          <p className="ficha__agotado">Esta presentación está agotada.{!unica && ' Prueba con otra.'}</p>
        ) : (
          <div className="ficha__compra">
            <Cantidad valor={cantidad} cambiar={setCantidad} de={producto.nombre} />
            <BotonAgregar producto={producto} presentacion={variante} cantidad={cantidad} variante="lima" texto="Agregar al carrito" antes={validar} />
          </div>
        )}
        <button type="button" className="enlace" onClick={() => abrir('carrito')}>Ver carrito</button>
        {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
      </div>
    </div>
  );
}
