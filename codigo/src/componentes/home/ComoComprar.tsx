import { useRef } from 'react';
import { TEXTOS } from '../../config/textos';
import { porId } from '../../datos/catalogo';
import { dinero } from '../../lib/formato';
import { gsap, MEDIOS, useMovimiento } from '../../lib/movimiento';
import { lineas, mensajePedido } from '../../lib/pedido';
import { Gota } from '../base/Gota';
import { Icono } from '../base/Icono';
import './ComoComprar.css';

// el pedido de ejemplo sale del catálogo y usa el mismo mensaje que el carrito
const EJEMPLO = lineas([
  { producto: 'glicerina', presentacion: '250-ml', cantidad: 1 },
  { producto: 'acido-hialuronico', presentacion: '30-ml', cantidad: 1 },
]);
const PRIMERO = porId.get('glicerina')!, SEGUNDO = porId.get('acido-hialuronico')!;
const MONTO = [590, 980];

export function ComoComprar() {
  const raiz = useRef<HTMLElement>(null);
  useMovimiento(raiz, (mm) => {
    mm.add(MEDIOS.movimiento, () => {
      const q = gsap.utils.selector(raiz);
      const pasos = q('.paso'), rellenos = q('.paso__relleno');
      const foto = q('.viaje__foto')[0], hueco = q('.viaje__hueco')[0], caja = q('.viaje')[0];
      // posición del hueco dentro de la escena, sin contar transformaciones en curso
      const destino = () => {
        let x = 0, y = 0, n: HTMLElement | null = hueco;
        while (n && n !== caja) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
        return { x: x - foto.offsetLeft, y: y - foto.offsetTop, s: hueco.offsetWidth / foto.offsetWidth };
      };
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: raiz.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } });
      // textos: uno a la vez
      tl.to(pasos[0], { yPercent: -100, opacity: 0, duration: 0.09 }, 0.27)
        .fromTo(pasos[1], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.11 }, 0.33)
        .to(pasos[1], { yPercent: -100, opacity: 0, duration: 0.09 }, 0.6)
        .fromTo(pasos[2], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.11 }, 0.66)
        .fromTo(rellenos[0], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.24, ease: 'none' }, 0)
        .fromTo(rellenos[1], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.24, ease: 'none' }, 0.33)
        .fromTo(rellenos[2], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.24, ease: 'none' }, 0.66)
        // paso 1: la foto se acerca y se elige la presentación
        .fromTo(q('.viaje__foto img'), { scale: 1.25 }, { scale: 1, duration: 0.24, ease: 'none' }, 0)
        .fromTo(q('.viaje__opciones'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power2.out' }, 0.03)
        .fromTo(q('.viaje__elegida'), { scale: 0 }, { scale: 1, duration: 0.05, ease: 'back.out(1.6)' }, 0.13)
        .to(q('.viaje__opciones'), { y: 24, opacity: 0, duration: 0.05 }, 0.25)
        // paso 2: la misma foto viaja a su línea del carrito
        .fromTo(q('.viaje__carrito'), { y: 120, opacity: 0, rotate: 3 }, { y: 0, opacity: 1, rotate: 0, duration: 0.15 }, 0.27)
        .to(foto, { x: () => destino().x, y: () => destino().y, scale: () => destino().s, borderRadius: 60, duration: 0.18 }, 0.27)
        .fromTo(q('.viaje__segunda'), { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.09, ease: 'power2.out' }, 0.44)
        .fromTo(q('.viaje__subtotal'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.07, ease: 'power2.out' }, 0.5)
        // paso 3: el carrito se convierte en mensaje
        .to(q('.viaje__pila'), { scale: 0.62, yPercent: -34, rotate: -5, opacity: 0, duration: 0.14 }, 0.6)
        .fromTo(q('.viaje__mensaje'), { scale: 0.4, yPercent: 40, opacity: 0 }, { scale: 1, yPercent: 0, opacity: 1, duration: 0.16, ease: 'power3.out' }, 0.67)
        .fromTo(q('.viaje__linea'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.05, stagger: 0.016, ease: 'power2.out' }, 0.72)
        .fromTo(q('.viaje__enviar'), { scale: 0 }, { scale: 1, duration: 0.06, ease: 'back.out(1.7)' }, 0.87)
        .set({}, {}, 1);
    });
  });
  const { pasos } = TEXTOS.comprar;
  const fila = (p: typeof PRIMERO, i: number, extra = '') => (
    <div className={`viaje__fila ${extra}`}>
      {i === 0 ? <span className="viaje__hueco" /> : <img className="viaje__mini" src={p.imagen} width="840" height="840" alt="" loading="lazy" />}
      <span><strong>{p.nombre}</strong><br />{EJEMPLO[i].cantidad} × {i === 0 ? '250 ml' : '30 ml'}</span>
      <b>{dinero(MONTO[i])}</b>
    </div>
  );
  return (
    <section ref={raiz} id="como-comprar" className="comprar" aria-labelledby="titulo-comprar">
      <div className="comprar__fijo">
        <div className="comprar__texto">
          <h2 id="titulo-comprar" className="comprar__titulo">{TEXTOS.comprar.titulo}</h2>
          <ol className="pasos">
            {pasos.map((p) => <li key={p.titulo} className="paso"><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}
          </ol>
          <div className="comprar__avance" aria-hidden="true">
            {pasos.map((p) => <span key={p.titulo} className="paso__marca"><Gota className="paso__contorno" /><Gota className="paso__relleno" /></span>)}
          </div>
        </div>
        <div className="viaje" aria-hidden="true">
          <div className="viaje__pila">
            <div className="viaje__carrito">
              <p className="viaje__cabeza"><Icono nombre="carrito" />Carrito</p>
              {fila(PRIMERO, 0)}
              {fila(SEGUNDO, 1, 'viaje__segunda')}
              <p className="viaje__subtotal"><span>Subtotal</span><strong>{dinero(MONTO[0] + MONTO[1])}</strong></p>
            </div>
            <div className="viaje__foto"><img src={PRIMERO.imagen} width="840" height="840" alt="" loading="lazy" /></div>
            <div className="viaje__opciones">
              {PRIMERO.presentaciones.map((v) => <span key={v.id}>{v.id === '250-ml' && <i className="viaje__elegida" />}<em>{v.nombre}</em></span>)}
            </div>
          </div>
          <div className="viaje__centro"><div className="viaje__mensaje">
            {mensajePedido(EJEMPLO, false).split('\n').filter(Boolean).map((l) => <p key={l} className="viaje__linea">{l}</p>)}
            <span className="viaje__enviar"><Icono nombre="flecha" /></span>
          </div></div>
        </div>
      </div>
    </section>
  );
}
