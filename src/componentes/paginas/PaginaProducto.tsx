import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { nombreCategoria, type Producto } from '../../datos/catalogo';
import { enlaceWhatsApp } from '../../lib/pedido';
import { relacionados } from '../../lib/listar';
import { Enlace } from '../../lib/ruta';
import { rutaTienda } from '../../lib/vistas';
import { Icono } from '../base/Icono';
import { Migas } from '../base/Migas';
import { Compra } from '../producto/Compra';
import { Cuadricula } from '../producto/Cuadricula';
import './PaginaProducto.css';

export function PaginaProducto({ producto }: { producto: Producto }) {
  const categoria = nombreCategoria(producto.categoria), volver = rutaTienda(producto.categoria);
  const extras = [['Cómo se usa', producto.uso], ['Precauciones', producto.precauciones]].filter((x) => x[1]);
  return (
    <>
      <article className="detalle">
        <div className="galeria">
          <div className="galeria__principal"><img src={producto.galeria[0]} width="1600" height="1185" alt={`${producto.nombre}. ${producto.descripcion}`} fetchPriority="high" /></div>
          <div className="galeria__segunda" aria-hidden="true"><img src={producto.galeria[1]} width="1600" height="1185" alt="" decoding="async" /></div>
        </div>
        <div className="detalle__compra">
          <Migas pasos={[{ a: '/tienda/', nombre: 'Tienda' }, { a: volver, nombre: categoria }]} actual={producto.nombre} />
          <h1>{producto.nombre}</h1>
          <Compra producto={producto} completa><p className="detalle__descripcion">{producto.descripcion}</p></Compra>
          {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
        </div>
        <div className="detalle__datos">
          <h2>Características</h2>
          <dl>{producto.detalles.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl>
          {extras.map(([t, x]) => <section key={t}><h3>{t}</h3><p>{x}</p></section>)}
          <a className="enlace" href={enlaceWhatsApp(`Hola, partícula. Tengo una consulta sobre ${producto.nombre}.`)} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp<Icono nombre="flecha" tamano={20} className="flecha" /></a>
        </div>
      </article>
      <section className="relacionados" aria-labelledby="titulo-relacionados">
        <div className="relacionados__cabeza">
          <h2 id="titulo-relacionados" className="titulo">Sigue explorando</h2>
          <Enlace className="enlace" a={volver}>Ver {categoria}<Icono nombre="flecha" tamano={20} className="flecha" /></Enlace>
        </div>
        <Cuadricula productos={relacionados(producto)} recortada />
      </section>
    </>
  );
}
