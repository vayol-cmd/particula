import { useEffect, useRef } from 'react';
import { MEDIOS } from '../../lib/movimiento';

/** Burbujas que suben dentro del vidrio azul. Solo trabaja mientras se ve. */
export function Burbujas({ cantidad = 34 }: { cantidad?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const lienzo = ref.current!;
    const c = lienzo.getContext('2d');
    if (!c || !matchMedia(MEDIOS.movimiento).matches) return;
    // una sola burbuja pintada con luz de borde y brillo; luego se estampa
    const sello = document.createElement('canvas'); sello.width = sello.height = 128;
    const s = sello.getContext('2d')!;
    const borde = s.createRadialGradient(64, 64, 34, 64, 64, 62);
    borde.addColorStop(0, 'rgb(177 189 244 / 0)'); borde.addColorStop(.78, 'rgb(177 189 244 / .2)'); borde.addColorStop(.95, 'rgb(230 235 255 / .8)'); borde.addColorStop(1, 'rgb(230 235 255 / 0)');
    s.fillStyle = borde; s.fillRect(0, 0, 128, 128);
    const brillo = s.createRadialGradient(44, 40, 0, 44, 40, 16);
    brillo.addColorStop(0, 'rgb(255 255 255 / .95)'); brillo.addColorStop(1, 'rgb(255 255 255 / 0)');
    s.fillStyle = brillo; s.fillRect(0, 0, 128, 128);

    let w = 0, h = 0, cuadro = 0, antes = 0, scroll = scrollY;
    const n = innerWidth < 700 ? Math.round(cantidad * .55) : cantidad;
    const b = Array.from({ length: n }, () => { const z = Math.random(); return { x: Math.random(), y: Math.random(), r: 2 + z ** 3 * 24, f: Math.random() * 6.28 }; });
    const medir = () => {
      const k = Math.min(devicePixelRatio, 1.5); w = lienzo.clientWidth; h = lienzo.clientHeight;
      lienzo.width = w * k; lienzo.height = h * k; c.setTransform(k, 0, 0, k, 0, 0);
    };
    const pintar = (t: number) => {
      const dt = Math.min(.05, (t - antes) / 1000); antes = t;
      const empuje = Math.max(-40, Math.min(40, scrollY - scroll)); scroll = scrollY;
      c.clearRect(0, 0, w, h);
      for (const p of b) {
        p.y -= ((14 + p.r * 2.6) * dt + empuje * p.r * .012) / h;
        if (p.y < -.06) { p.y = 1.06; p.x = Math.random(); } else if (p.y > 1.07) p.y = -.05;
        c.globalAlpha = Math.min(1, .35 + p.r / 26);
        c.drawImage(sello, p.x * w + Math.sin(t / 1400 + p.f) * p.r * .7 - p.r, p.y * h - p.r, p.r * 2, p.r * 2);
      }
      cuadro = requestAnimationFrame(pintar);
    };
    const ver = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(cuadro);
      if (e.isIntersecting) { antes = performance.now(); scroll = scrollY; cuadro = requestAnimationFrame(pintar); }
    });
    const tam = new ResizeObserver(medir);
    ver.observe(lienzo); tam.observe(lienzo);
    return () => { ver.disconnect(); tam.disconnect(); cancelAnimationFrame(cuadro); };
  }, [cantidad]);
  return <canvas ref={ref} className="burbujas" aria-hidden="true" />;
}
