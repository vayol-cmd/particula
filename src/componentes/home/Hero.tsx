import { publico } from '../../lib/publico';
import { useRef } from 'react';
import { TEXTOS } from '../../config/textos';
import { useInterfaz } from '../../estado/interfaz';
import { gsap, MEDIOS, useMovimiento } from '../../lib/movimiento';
import { EscenaHero } from '../arte/EscenaHero';
import { Icono } from '../base/Icono';
import './Hero.css';

const CUADROS = 10;
const BOCA = { x: 0.619, y: 0.8 };

export function Hero() {
  const { mostrarTienda } = useInterfaz();
  const raiz = useRef<HTMLElement>(null);

  useMovimiento(raiz, (mm) => {
    mm.add(MEDIOS.movimiento, () => {
      const el = raiz.current!;
      const escena = el.querySelector<HTMLElement>('.escena')!;
      const alto = () => escena.offsetHeight;
      const tira = { c: 0 };
      const tiras = gsap.utils.toArray<HTMLElement>('[data-tira]', el);
      const pintar = () => { const y = `${(Math.round(tira.c) / (CUADROS - 1)) * 100}%`; tiras.forEach((t) => { t.style.backgroundPositionY = y; }); };

      // la boca viaja al centro solo tan rápido como crece el frasco: su base nunca se separa del borde inferior
      const camara = { p: 0 };
      const mover3d = () => {
        const { p } = camara, escala = 1 + 10 * p ** 3.2, H = alto();
        const dx = el.offsetWidth / 2 - (escena.offsetLeft + escena.offsetWidth * BOCA.x);
        const dy = innerHeight * 0.52 - (escena.offsetTop + H * BOCA.y);
        const y = Math.max(dy, -H * (1 - BOCA.y) * (escala - 1) * 0.97);
        gsap.set(escena, { x: dx * gsap.parseEase('power1.inOut')(p), y, scale: escala });
      };

      // dentro de la boca ya está la sección siguiente: se abre como una lente hasta llenar la pantalla
      const siguiente = document.querySelector<HTMLElement>('.categorias__fijo');
      const boca = el.querySelector('.capa--onda')!;
      const paso = { t: 0 };
      const abrir = () => {
        if (!siguiente) return;
        const { t } = paso;
        if (t >= 1) { siguiente.style.clipPath = ''; return; }
        const b = boca.getBoundingClientRect(), r = siguiente.getBoundingClientRect();
        siguiente.style.clipPath = `ellipse(${innerWidth * 0.95 * t}px ${innerHeight * 0.95 * t ** 1.7}px at ${b.left + b.width / 2 - r.left}px ${b.top + b.height / 2 - r.top}px)`;
      };

      // La gota se estira y cae, la pipeta se retira y la cámara entra al frasco.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
      });
      tl.to(tira, { c: CUADROS - 1, duration: 0.1, ease: 'power1.in', onUpdate: pintar }, 0)
        .to('[data-gota]', { y: () => alto() * 0.012, duration: 0.1, ease: 'power1.in' }, 0)
        .to('[data-gota]', { y: () => alto() * 0.42, duration: 0.15, ease: 'power2.in' }, 0.1)
        .set('[data-gota]', { autoAlpha: 0 }, 0.27)
        .to('[data-gota]', { scaleX: 0.92, scaleY: 1.08, duration: 0.1 }, 0.12)
        .to('[data-resto]', { scaleY: 0.35, duration: 0.05, ease: 'power2.out' }, 0.1)
        .to('[data-capa="pipeta"], [data-resto]', { x: () => alto() * 0.42, y: () => alto() * -0.56, duration: 0.26, ease: 'power1.in' }, 0.14)
        .fromTo('[data-onda]', { scale: 0.1, opacity: 0 }, { scale: 1, duration: 0.14, stagger: 0.035, ease: 'power2.out' }, 0.22)
        .to('[data-onda]', { keyframes: { opacity: [0, 0.9, 0] }, duration: 0.14, stagger: 0.035 }, 0.22)
        .to('.hero__texto', { y: -90, autoAlpha: 0, duration: 0.17, ease: 'power1.in' }, 0.05)
        .to(camara, { p: 1, duration: 0.66, onUpdate: mover3d }, 0.3)
        .to('.hero__fondo', { scale: 1.5, duration: 0.66, ease: 'power2.in' }, 0.3)
        .to(paso, { t: 1, duration: 0.3, ease: 'power1.in', onUpdate: abrir }, 0.62)
        .set({}, {}, 1);
      abrir();
      // la sección sigue moviéndose bajo la lente: hay que recentrarla en cada paso del scroll
      const centrar = () => { if (paso.t < 1) abrir(); };
      addEventListener('scroll', centrar, { passive: true });
      return () => { removeEventListener('scroll', centrar); if (siguiente) siguiente.style.clipPath = ''; gsap.set(escena, { clearProps: 'transform' }); tiras.forEach((t) => { t.style.backgroundPositionY = ''; }); };
    });

    mm.add(MEDIOS.escritorio, () => {
      // cada plano sigue al puntero a distinta profundidad
      const capas = gsap.utils.toArray<HTMLElement>('.hero [data-prof]').map((c) => ({
        k: Number(c.dataset.prof), x: gsap.quickTo(c, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(c, 'y', { duration: 0.9, ease: 'power3' }),
      }));
      const mover = (e: PointerEvent) => {
        if (scrollY > innerHeight) return;
        const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
        capas.forEach((c) => { c.x(-dx * c.k * 2); c.y(-dy * c.k); });
      };
      addEventListener('pointermove', mover, { passive: true });
      return () => removeEventListener('pointermove', mover);
    });
  });

  return (
    <section ref={raiz} id="inicio" className="hero">
      <div className="hero__escenario">
        <img className="hero__fondo" src={publico('/fotos/hero/fondo.webp')} width="1600" height="900" alt="" />
        <EscenaHero />
        <div className="contenedor hero__marco">
          <div className="hero__texto">
            <h1 className="hero__titulo">
              {TEXTOS.hero.titulo.map((l, i) => (
                <span key={l} className="hero__linea" style={{ '--i': i } as React.CSSProperties}><span>{l}{' '}</span></span>
              ))}
            </h1>
            <p className="hero__bajada">{TEXTOS.hero.bajada}</p>
            <button type="button" className="boton boton--lima" onClick={() => mostrarTienda('todos')}>
              {TEXTOS.hero.cta}<Icono nombre="flecha" className="flecha" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
