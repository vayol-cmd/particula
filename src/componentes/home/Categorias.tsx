import { publico } from '../../lib/publico';
import { useRef, useState } from 'react';
import { TEXTOS } from '../../config/textos';
import { CATEGORIAS } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { gsap, ScrollTrigger, useMovimiento } from '../../lib/movimiento';
import { Burbujas } from '../arte/Burbujas';
import { Gota } from '../base/Gota';
import { Icono } from '../base/Icono';
import './Categorias.css';

const FIJA = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
const Foto = ({ id }: { id: string }) => (
  <picture>
    <source media="(max-width: 899px)" srcSet={publico(`/fotos/${id}-m.webp`)} />
    <img src={publico(`/fotos/${id}.webp`)} width="2000" height="1125" alt="" loading="lazy" decoding="async" />
  </picture>
);

export function Categorias() {
  const { mostrarTienda } = useInterfaz();
  const [activa, setActiva] = useState(0);
  const raiz = useRef<HTMLElement>(null);

  useMovimiento(raiz, (mm) => {
    mm.add(FIJA, () => {
      gsap.fromTo('.categorias__toma img', { scale: 1.22 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.4 } });
      // primero la foto a pantalla completa; después entra el índice
      gsap.fromTo('.categorias__indice', { xPercent: 101 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: raiz.current, start: 'top -40%', end: 'top -64%', scrub: 0.3 } });
      // el recorrido fijo pasa por las tres categorías; el puntero también elige
      let paso = 0;
      ScrollTrigger.create({
        trigger: raiz.current, start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => { const p = progress < 0.5 ? 0 : progress < 0.76 ? 1 : 2; if (p !== paso) { paso = p; setActiva(p); } },
      });
    });
  });

  return (
    <section ref={raiz} className="categorias" aria-labelledby="titulo-categorias">
      <div className="categorias__fijo">
        <div className="categorias__indice">
          <Burbujas cantidad={14} />
          <h2 id="titulo-categorias" className="titulo">{TEXTOS.categorias.titulo}</h2>
          <ul className="categorias__lista" style={{ '--activa': activa } as React.CSSProperties}>
            {CATEGORIAS.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button" className="categoria" data-activa={i === activa || undefined}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActiva(i); }}
                  onFocus={() => setActiva(i)} onClick={() => mostrarTienda(c.id)}
                >
                  <span className="categoria__mini"><Foto id={c.id} /></span>
                  <span className="categoria__nombre">{c.nombre}</span>
                  <span className="categoria__detalle">{c.detalle}</span>
                  <Icono nombre="flecha" tamano={30} className="flecha" />
                </button>
              </li>
            ))}
            <li className="categorias__gota" aria-hidden="true"><Gota /></li>
          </ul>
        </div>
        <div className="categorias__escena" aria-hidden="true">
          {CATEGORIAS.map((c, i) => (
            <div key={c.id} className={`categorias__toma categorias__toma--${c.id}`} data-activa={i <= activa || undefined}><Foto id={c.id} /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
