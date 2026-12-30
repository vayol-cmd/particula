import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { nombreCategoria } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { Enlace } from '../../lib/ruta';
import { rutaProducto } from '../../lib/vistas';
import { Panel } from '../base/Panel';
import { Compra } from './Compra';
import { ImagenProducto } from './ImagenProducto';
import './Opciones.css';

/** Ficha rápida: elegir presentación sin salir de la lista. */
export function Opciones() {
  const { panel, producto, cerrar } = useInterfaz();
  return (
    <Panel abierto={panel === 'opciones'} cerrar={cerrar} titulo={producto?.nombre ?? 'Producto'} lado="centro">
      {producto && (
        <div key={producto.id} className="panel__cuerpo ficha">
          <div className="ficha__foto"><ImagenProducto producto={producto} /></div>
          <div className="ficha__datos">
            <p>{nombreCategoria(producto.categoria)}</p>
            <p className="ficha__descripcion">{producto.descripcion}</p>
            <Compra producto={producto} />
            <Enlace className="enlace" a={rutaProducto(producto)} onClick={cerrar}>Ver ficha completa</Enlace>
            {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
          </div>
        </div>
      )}
    </Panel>
  );
}
