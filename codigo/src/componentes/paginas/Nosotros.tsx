import { TEXTOS } from '../../config/textos';
import { publico } from '../../lib/publico';
import { Enlace } from '../../lib/ruta';
import { Icono } from '../base/Icono';
import './Nosotros.css';

const T = TEXTOS.nosotros;

export function Nosotros() {
  const palabras = T.que.texto.split(' ');
  return (
    <>
      <section className="esencia" aria-labelledby="titulo-nosotros">
        <div className="esencia__fijo">
          <picture className="esencia__foto" aria-hidden="true">
            <source media="(max-width: 899px)" srcSet={publico('/fotos/nosotros-m.webp')} />
            <img src={publico('/fotos/nosotros.webp')} width="2000" height="1125" alt="" fetchPriority="high" />
          </picture>
          <h1 id="titulo-nosotros">{T.titulo.map((l) => <span key={l}>{l} </span>)}</h1>
        </div>
      </section>

      <section className="que-es" aria-labelledby="titulo-que-es">
        <div className="que-es__fijo">
          <h2 id="titulo-que-es">{T.que.titulo}</h2>
          <p className="que-es__texto">
            {palabras.map((p, i) => <span key={i} style={{ '--p': i / palabras.length } as React.CSSProperties}>{p} </span>)}
          </p>
        </div>
      </section>

      <section className="filosofia" aria-labelledby="titulo-filosofia">
        <div className="filosofia__fijo">
          <div className="filosofia__foto" aria-hidden="true"><img src={publico('/fotos/gotas.webp')} width="2000" height="1125" alt="" loading="lazy" decoding="async" /></div>
          <div className="filosofia__texto">
            <h2 id="titulo-filosofia">{T.filosofia.titulo}</h2>
            <p className="filosofia__frase">{T.filosofia.frase}</p>
            <p>{T.filosofia.texto}</p>
          </div>
        </div>
      </section>

      <section className="valores" aria-label="Lo que nos importa">
        {T.valores.map((v, i) => (
          <article key={v.titulo} className="valor" style={{ '--i': i } as React.CSSProperties}>
            <div className="valor__texto"><h2>{v.titulo}</h2><p>{v.texto}</p></div>
            <div className="valor__foto" aria-hidden="true"><img src={publico(`/fotos/${v.foto}.webp`)} width="2000" height="1125" alt="" loading="lazy" decoding="async" /></div>
          </article>
        ))}
      </section>

      <section className="cierre">
        <h2>{T.cierre.titulo}</h2>
        <Enlace className="boton boton--lima" a="/tienda/">{T.cierre.cta}<Icono nombre="flecha" className="flecha" /></Enlace>
      </section>
    </>
  );
}
