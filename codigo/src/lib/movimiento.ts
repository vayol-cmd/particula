import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, type RefObject } from 'react';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const MEDIOS = {
  movimiento: '(prefers-reduced-motion: no-preference)',
  escritorio: '(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
};

/**
 * Ejecuta `preparar` dentro de un contexto de GSAP atado a `raiz`: los
 * selectores quedan acotados y todo se revierte al desmontar o al cambiar
 * la preferencia de movimiento.
 */
export function useMovimiento(raiz: RefObject<HTMLElement | null>, preparar: (mm: gsap.MatchMedia) => void) {
  useEffect(() => {
    const mm = gsap.matchMedia(raiz.current ?? undefined);
    preparar(mm);
    return () => mm.revert();
    // la preparación es estática: se monta una vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
export { gsap, ScrollTrigger };
