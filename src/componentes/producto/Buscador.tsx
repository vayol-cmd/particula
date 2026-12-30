import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { CATEGORIAS, nombreCategoria } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { buscar } from '../../lib/buscar';
import { Icono } from '../base/Icono';
import { Panel } from '../base/Panel';
import { ImagenProducto } from './ImagenProducto';
import './Buscador.css';

export function Buscador() {
  const { panel, cerrar, verProducto, mostrarTienda } = useInterfaz();
  const abierto = panel === 'buscar';
  const [texto, setTexto] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const consulta = useDeferredValue(texto.trim());
  const hallados = buscar(consulta);

  useEffect(() => { if (abierto) { setTexto(''); campo.current?.focus(); } }, [abierto]);

  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo="Buscar" lado="arriba" className="buscador">
      <div className="panel__cuerpo">
        <form role="search" className="buscador__campo" onSubmit={(e) => { e.preventDefault(); if (hallados[0]) verProducto(hallados[0]); }}>
          <Icono nombre="buscar" tamano={28} />
          <input ref={campo} type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Frasco, glicerina, crema" aria-label="Buscar productos" autoComplete="off" enterKeyHint="search" />
        </form>
        <p className="buscador__estado" role="status">
          {!consulta ? 'O entra directo a una categoría' : hallados.length ? `${hallados.length} ${hallados.length === 1 ? 'resultado' : 'resultados'} para «${consulta}»` : `No encontramos «${consulta}». Prueba con otra palabra o revisa una categoría.`}
        </p>
        {hallados.length > 0 ? (
          <ul className="buscador__lista">
            {hallados.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => verProducto(x)}>
                  <ImagenProducto producto={x} className="miniatura" />
                  <span><strong>{x.nombre}</strong><br />{nombreCategoria(x.categoria)}, {x.presentaciones.map((v) => v.nombre).join(' y ')}</span>
                  <Icono nombre="flecha" className="flecha" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="buscador__categorias">
            {CATEGORIAS.map((c) => <button key={c.id} type="button" onClick={() => mostrarTienda(c.id)}>{c.nombre}</button>)}
          </div>
        )}
      </div>
    </Panel>
  );
}
