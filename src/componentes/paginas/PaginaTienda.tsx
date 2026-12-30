import { useRef } from 'react';
import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { CATEGORIAS, type IdCategoria } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { listar, ORDENES, presentacionesDe } from '../../lib/listar';
import { Enlace, navegar, useRuta } from '../../lib/ruta';
import { rutaTienda } from '../../lib/vistas';
import { Icono } from '../base/Icono';
import { Migas } from '../base/Migas';
import { Panel } from '../base/Panel';
import { Cuadricula } from '../producto/Cuadricula';
import { Portada } from './Portada';
import './PaginaTienda.css';

const POR_PAGINA = 8;
const plural = (n: number) => `${n} ${n === 1 ? 'producto' : 'productos'}`;

/** Una sola plantilla para todos los productos, cada categoría y los resultados de búsqueda. */
export function PaginaTienda({ categoria }: { categoria: IdCategoria | null }) {
  const { panel, abrir, cerrar } = useInterfaz();
  const { ruta, parametros } = useRuta();
  const zona = useRef<HTMLElement>(null);
  const datos = CATEGORIAS.find((c) => c.id === categoria);
  const q = parametros.get('q') ?? '', orden = parametros.get('orden') ?? '';
  const opciones = presentacionesDe(categoria);
  const presentacion = opciones.find((x) => x.id === parametros.get('presentacion'))?.id ?? '';
  const ver = Math.max(POR_PAGINA, Number(parametros.get('ver')) || 0);
  const lista = listar({ categoria, texto: q, presentacion, orden });
  const visibles = lista.slice(0, ver);
  const activos = Number(!!presentacion) + Number(!!orden);

  // los filtros viven en la dirección: se comparten y sobreviven a Atrás
  const cambiar = (cambios: Record<string, string>, reemplazar = false) => {
    const n = new URLSearchParams(parametros);
    if (!('ver' in cambios)) n.delete('ver');
    for (const [k, v] of Object.entries(cambios)) if (v) n.set(k, v); else n.delete(k);
    navegar(ruta + (n.size ? `?${n}` : ''), { mantener: true, reemplazar });
    if (!('ver' in cambios) && zona.current!.getBoundingClientRect().top < 0) zona.current!.scrollIntoView({ behavior: 'instant' });
  };
  const limpiar = () => cambiar({ q: '', presentacion: '', orden: '' });
  const conservar = q ? `?q=${encodeURIComponent(q)}` : '';
  const enTodas = categoria && q ? listar({ categoria: null, texto: q }).length : 0;

  return (
    <>
      <Portada foto={categoria ?? 'todos'} clase="portada--tienda">
        <Migas pasos={[{ a: '/', nombre: 'Inicio' }, ...(datos ? [{ a: '/tienda/', nombre: 'Tienda' }] : [])]} actual={datos?.nombre ?? 'Tienda'} />
        <h1>{datos?.nombre ?? TEXTOS.tienda.titulo}</h1>
        <p className="portada__bajada">{datos?.detalle ?? TEXTOS.tienda.bajada}</p>
      </Portada>

      <section ref={zona} className="catalogo" aria-label="Productos">
        <div className="catalogo__barra">
          <nav className="catalogo__categorias" aria-label="Categorías">
            {[{ id: 'todos' as const, nombre: 'Todos' }, ...CATEGORIAS].map((c) => (
              <Enlace key={c.id} a={rutaTienda(c.id) + conservar} aria-current={(categoria ?? 'todos') === c.id ? 'page' : undefined}>{c.nombre}</Enlace>
            ))}
          </nav>
          <div className="catalogo__herramientas">
            <form role="search" className="catalogo__buscar" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement).blur(); }}>
              <Icono nombre="buscar" tamano={20} />
              <input type="search" value={q} onChange={(e) => cambiar({ q: e.target.value }, true)} placeholder="Buscar" aria-label="Buscar en la tienda" autoComplete="off" enterKeyHint="search" />
            </form>
            <label className="selector">
              <span className="solo-lector">Presentación</span>
              <select value={presentacion} data-activo={!!presentacion || undefined} onChange={(e) => cambiar({ presentacion: e.target.value })}>
                <option value="">Presentación</option>
                {opciones.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
              </select>
              <Icono nombre="abajo" tamano={18} />
            </label>
            <label className="selector">
              <span className="solo-lector">Ordenar por</span>
              <select value={orden} data-activo={!!orden || undefined} onChange={(e) => cambiar({ orden: e.target.value })}>
                {ORDENES.map((o) => <option key={o.id} value={o.id}>{o.nombre}</option>)}
              </select>
              <Icono nombre="abajo" tamano={18} />
            </label>
            <button type="button" className="catalogo__filtrar" onClick={() => abrir('filtros')} aria-haspopup="dialog">Filtrar{activos > 0 && ` (${activos})`}</button>
          </div>
        </div>

        <div className="catalogo__resultado">
          <p role="status">{q ? `${plural(lista.length)} para «${q}»` : plural(lista.length)}</p>
          {(q || activos > 0) && <button type="button" className="enlace" onClick={limpiar}>Limpiar filtros</button>}
          {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
        </div>

        <h2 className="solo-lector">Lista de productos</h2>
        {lista.length > 0 ? <Cuadricula productos={visibles} /> : (
          <div className="catalogo__vacio">
            <p>{TEXTOS.tienda.vacio}</p>
            {enTodas > 0 && !presentacion
              ? <Enlace className="boton boton--lima" a={`/tienda/?q=${encodeURIComponent(q)}`}>Ver {plural(enTodas)} en toda la tienda</Enlace>
              : <button type="button" className="boton boton--lima" onClick={limpiar}>Limpiar filtros</button>}
          </div>
        )}
        {lista.length > visibles.length && (
          <div className="catalogo__mas">
            <button type="button" className="boton boton--azul" onClick={() => cambiar({ ver: String(ver + POR_PAGINA) }, true)}>Mostrar {Math.min(POR_PAGINA, lista.length - visibles.length)} más</button>
          </div>
        )}
      </section>

      <Panel abierto={panel === 'filtros'} cerrar={cerrar} titulo="Filtrar y ordenar" lado="centro" className="panel-filtros">
        <div className="panel__cuerpo">
          <Grupo titulo="Presentación" nombre="f-presentacion" valor={presentacion} opciones={[{ id: '', nombre: 'Todas' }, ...opciones]} elegir={(v) => cambiar({ presentacion: v })} />
          <Grupo titulo="Ordenar por" nombre="f-orden" valor={orden} opciones={ORDENES} elegir={(v) => cambiar({ orden: v })} />
        </div>
        <div className="panel-filtros__pie">
          {activos > 0 && <button type="button" className="enlace" onClick={() => cambiar({ presentacion: '', orden: '' })}>Limpiar</button>}
          <button type="button" className="boton boton--lima" onClick={cerrar}>{lista.length ? `Ver ${plural(lista.length)}` : 'Sin resultados'}</button>
        </div>
      </Panel>
    </>
  );
}

const Grupo = ({ titulo, nombre, valor, opciones, elegir }: { titulo: string; nombre: string; valor: string; opciones: readonly { id: string; nombre: string }[]; elegir: (v: string) => void }) => (
  <fieldset className="grupo-filtro">
    <legend>{titulo}</legend>
    {opciones.map((o) => (
      <label key={o.id}><input type="radio" name={nombre} checked={valor === o.id} onChange={() => elegir(o.id)} /><span>{o.nombre}</span></label>
    ))}
  </fieldset>
);
