import { useSyncExternalStore, type AnchorHTMLAttributes } from 'react';
import { flushSync } from 'react-dom';

/**
 * Navegación con la API de historial. Las rutas internas empiezan y terminan en `/`
 * (`/tienda/insumos/`) y se les antepone la carpeta de publicación (`/` o `/particula/`).
 */
const RAIZ = import.meta.env.BASE_URL;
export const direccion = (ruta: string) => RAIZ + ruta.replace(/^\//, '');

let rutaServidor = '/';
export const fijarRutaServidor = (ruta: string) => { rutaServidor = ruta; };

const enCliente = typeof window !== 'undefined';
const camino = () => {
  const c = '/' + location.pathname.slice(RAIZ.length);
  return c.endsWith('/') ? c : c + '/';
};
// lo que React ve: cambia solo al pintar, para que la transición capture antes la página anterior
let completa = '';
const actual = () => completa || camino() + location.search;
const oyentes = new Set<() => void>();
const suscribir = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f); }; };

/** Camino y parámetros actuales. Al hidratar se ignoran los parámetros: el HTML guardado no los conoce. */
export function useRuta() {
  const donde = useSyncExternalStore(suscribir, actual, () => (enCliente ? camino() : rutaServidor));
  const [ruta, consulta = ''] = donde.split('?');
  return { ruta, parametros: new URLSearchParams(consulta) };
}

/* posición de cada entrada del historial, para que Atrás vuelva al mismo punto */
const LLAVE = 'particula:posiciones';
let posiciones: Record<string, number> = {};
let clave = '';
const nueva = () => Math.random().toString(36).slice(2, 9);
type Destino = { y: number } | { ancla: string } | null;

function mover(d: Destino, suave: boolean) {
  if (!d) return;
  const behavior = suave && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant';
  if ('y' in d) scrollTo({ top: d.y, behavior });
  else document.getElementById(d.ancla)?.scrollIntoView({ behavior });
}

const idProducto = (ruta: string) => /^\/producto\/([^/]+)\//.exec(ruta)?.[1];
const fotoTarjeta = (id?: string) => {
  const f = id && document.querySelector<HTMLElement>(`[data-producto="${id}"] .producto__foto`);
  if (!f) return null;
  const r = f.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight ? f : null;
};

let vista = ''; // camino que está pintado ahora
function pintar(destino: Destino, transicion: boolean) {
  const antes = vista, despues = camino();
  vista = despues;
  const cambia = antes !== despues;
  const aplicar = () => {
    completa = camino() + location.search;
    flushSync(() => oyentes.forEach((f) => f()));
    mover(destino, !cambia);
    if (cambia && transicion) document.getElementById('contenido')?.focus({ preventScroll: true });
  };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('dialog[open]');
  if (!cambia || !transicion || quieto || !document.startViewTransition) { aplicar(); return; }

  // la foto de la tarjeta se convierte en la foto de la ficha, y al revés
  const ida = fotoTarjeta(idProducto(despues));
  let vuelta: HTMLElement | null = null;
  if (ida) {
    document.querySelector<HTMLElement>('.galeria__principal')?.style.setProperty('view-transition-name', 'none');
    ida.style.setProperty('view-transition-name', 'foto-producto');
  }
  const t = document.startViewTransition(() => {
    aplicar();
    if (!idProducto(despues)) { vuelta = fotoTarjeta(idProducto(antes)); vuelta?.style.setProperty('view-transition-name', 'foto-producto'); }
  });
  t.ready.catch(() => { /* transición interrumpida: la página ya cambió */ });
  t.finished.finally(() => { ida?.style.removeProperty('view-transition-name'); vuelta?.style.removeProperty('view-transition-name'); });
}

/** `mantener` cambia filtros sin mover la página; `reemplazar` no agrega un paso a Atrás. */
export function navegar(a: string, { reemplazar = false, mantener = false } = {}) {
  const [resto, ancla] = a.split('#');
  const url = direccion(resto || camino()) + (ancla ? `#${ancla}` : '');
  if (!reemplazar) clave = nueva();
  history[reemplazar ? 'replaceState' : 'pushState']({ k: clave }, '', url);
  pintar(mantener ? null : ancla ? { ancla } : { y: 0 }, !mantener);
}

/** Se llama una vez, antes de hidratar. */
export function iniciarNavegacion() {
  try { posiciones = JSON.parse(sessionStorage.getItem(LLAVE) ?? '{}'); } catch { /* sin almacenamiento */ }
  history.scrollRestoration = 'manual';
  vista = camino();
  completa = vista + location.search;
  const previa = history.state?.k as string | undefined;
  clave = previa ?? nueva();
  if (!previa) history.replaceState({ k: clave }, '');
  addEventListener('scroll', () => { posiciones[clave] = scrollY; }, { passive: true });
  addEventListener('pagehide', () => { try { sessionStorage.setItem(LLAVE, JSON.stringify(posiciones)); } catch { /* idem */ } });
  addEventListener('popstate', (e) => {
    const ancla = location.hash.slice(1);
    clave = e.state?.k ?? nueva();
    if (!e.state?.k) history.replaceState({ k: clave }, '');
    const y = posiciones[clave];
    pintar(y !== undefined ? { y } : ancla ? { ancla } : { y: 0 }, true);
  });
  const y = previa === undefined ? undefined : posiciones[previa];
  return () => { if (y) mover({ y }, false); };
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { a: string; mantener?: boolean };
/** Enlace real: funciona sin JavaScript, con clic central y con «abrir en otra pestaña». */
export function Enlace({ a, mantener, onClick, ...resto }: Props) {
  return (
    <a
      {...resto} href={direccion(a)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navegar(a, { mantener });
      }}
    />
  );
}
