import { publico } from '../../lib/publico';
import { Enlace } from '../../lib/ruta';
import { useRef } from 'react';
import { TEXTOS } from '../../config/textos';
import { gsap, MEDIOS, useMovimiento } from '../../lib/movimiento';
import { Icono } from '../base/Icono';
import './Sobre.css';

export function Sobre() {
  const raiz = useRef<HTMLElement>(null);
  useMovimiento(raiz, (mm) => {
    mm.add(MEDIOS.movimiento, () => {
      // el titular se enciende palabra por palabra al avanzar
      gsap.fromTo('.sobre__palabra', { opacity: 0.65, y: 26 }, {
        opacity: 1, y: 0, stagger: 0.5, ease: 'power2.out',
        scrollTrigger: { trigger: '.sobre__titulo', start: 'top 92%', end: 'top 50%', scrub: 0.4 },
      });
    });
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      // la foto crece de ventana a pantalla completa y después la cámara se aleja
      gsap.fromTo('.sobre__foto', { '--cierre': 1 }, { '--cierre': 0, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top 90%', end: 'top top', scrub: 0.3 } });
      gsap.fromTo('.sobre__foto img', { scale: 1.22, rotate: -4 }, { scale: 1, rotate: 0, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.4 } });
    });
  });
  return (
    <section ref={raiz} id="nosotros" className="sobre" aria-labelledby="titulo-sobre">
      <div className="sobre__fijo">
        <div className="sobre__foto" aria-hidden="true">
          <picture>
            <source media="(max-width: 899px)" srcSet={publico('/fotos/sobre-m.webp')} />
            <img src={publico('/fotos/sobre.webp')} width="2000" height="1125" alt="" loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="sobre__texto">
          <h2 id="titulo-sobre" className="sobre__titulo">
            {TEXTOS.sobre.titulo.map((l) => (
              <span key={l} className="sobre__linea">{l.split(' ').map((p) => <span key={p} className="sobre__palabra">{p} </span>)}</span>
            ))}
          </h2>
          <p>{TEXTOS.sobre.texto}</p>
          <Enlace className="enlace" a="/nosotros/">{TEXTOS.sobre.enlace}<Icono nombre="flecha" tamano={20} className="flecha" /></Enlace>
        </div>
      </div>
    </section>
  );
}
