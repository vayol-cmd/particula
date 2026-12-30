import { estaAgotado, type Producto } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { dinero, precio } from '../../lib/formato';
import { Enlace } from '../../lib/ruta';
import { rutaProducto } from '../../lib/vistas';
import { BotonAgregar } from './BotonAgregar';
import { ImagenProducto } from './ImagenProducto';
import './TarjetaProducto.css';

export function TarjetaProducto({ producto }: { producto: Producto }) {
  const { verOpciones } = useInterfaz();
  const { presentaciones } = producto;
  const agotado = estaAgotado(producto);
  const varias = presentaciones.length > 1;
  const minimo = Math.min(...presentaciones.map((v) => v.precio ?? Infinity));

  return (
    <article className="producto">
      <h3 className="producto__nombre">
        <Enlace a={rutaProducto(producto)}>{producto.nombre}</Enlace>
      </h3>
      <div className="producto__foto" data-agotado={agotado || undefined}><ImagenProducto producto={producto} /></div>
      <p className="producto__presentacion">{presentaciones.map((v) => v.nombre).join(', ')}</p>
      <p className="producto__precio">{varias && Number.isFinite(minimo) ? <><small>Desde</small> {dinero(minimo)}</> : precio(presentaciones[0].precio)}</p>
      <div className="producto__accion">
        {agotado ? <p className="producto__agotado">Agotado</p>
          : varias ? <button type="button" className="boton boton--azul" onClick={() => verOpciones(producto)} aria-haspopup="dialog">Ver opciones<span className="solo-lector"> de {producto.nombre}</span></button>
          : <BotonAgregar producto={producto} presentacion={presentaciones[0]} />}
      </div>
    </article>
  );
}
