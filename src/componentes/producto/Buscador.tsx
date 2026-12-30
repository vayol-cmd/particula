import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { CATEGORIAS, nombreCategoria } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { buscar } from '../../lib/buscar';
import { Enlace, navegar } from '../../lib/ruta';
import { rutaProducto, rutaTienda } from '../../lib/vistas';
import { Icono } from '../base/Icono';
import { Panel } from '../base/Panel';
import { ImagenProducto } from './ImagenProducto';
import './Buscador.css';

export function Buscador() {
  const { panel, cerrar } = useInterfaz();
  const abierto = panel === 'buscar';
  const [texto, setTexto] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const consulta = useDeferredValue(texto.trim());
  const hallados = buscar(consulta);

  useEffect(() => { if (abierto) { setTexto(''); campo.current?.focus(); } }, [abierto]);

  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo="Buscar" lado="arriba" className="buscador">
      <div className="panel__cuerpo">
        <form role="search" className="buscador__campo" onSubmit={(e) => { e.preventDefault(); cerrar(); navegar(texto.trim() ? `/tienda/?q=${encodeURIComponent(texto.trim())}` : '/tienda/'); }}>
          <Icono nombre="buscar" tamano={28} />
          <input ref={campo} type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Frasco, glicerina, crema" aria-label="Buscar productos" autoComplete="off" enterKeyHint="search" />
        </form>
        <p className="buscador__estado" role="status">
          {!consulta ? 'O entra directo a una categoría' : hallados.length ? `${hallados.length} ${hallados.length === 1 ? 'resultado' : 'resultados'} para «${consulta}»` : `No encontramos «${consulta}». Prueba con otra palabra o revisa una categoría.`}
        </p>
        {hallados.length > 0 ? (<>
          <ul className="buscador__lista">
            {hallados.map((x) => (
              <li key={x.id}>
                <Enlace a={rutaProducto(x)} onClick={cerrar}>
                  <ImagenProducto producto={x} className="miniatura" />
                  <span><strong>{x.nombre}</strong><br />{nombreCategoria(x.categoria)}, {x.presentaciones.map((v) => v.nombre).join(' y ')}</span>
                  <Icono nombre="flecha" className="flecha" />
                </Enlace>
              </li>
            ))}
          </ul>
          <Enlace className="enlace" a={`/tienda/?q=${encodeURIComponent(consulta)}`} onClick={cerrar}>Ver resultados en la tienda<Icono nombre="flecha" tamano={20} className="flecha" /></Enlace>
        </>) : (
          <div className="buscador__categorias">
            {CATEGORIAS.map((c) => <Enlace key={c.id} a={rutaTienda(c.id)} onClick={cerrar}>{c.nombre}</Enlace>)}
          </div>
        )}
      </div>
    </Panel>
  );
}
