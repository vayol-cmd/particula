import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { IdCategoria, Producto } from '../datos/catalogo';

export type Panel = 'carrito' | 'buscar' | 'menu' | 'opciones' | null;
export type Filtro = IdCategoria | 'todos';

type Interfaz = {
  panel: Panel; abrir: (p: Exclude<Panel, 'opciones' | null>) => void; cerrar: () => void;
  producto: Producto | null; verProducto: (p: Producto) => void;
  filtro: Filtro; verTodo: boolean; mostrarTienda: (f: Filtro, todo?: boolean) => void;
  anunciar: (texto: string) => void; anuncio: string;
};
const Contexto = createContext<Interfaz | null>(null);

export const irA = (id: string) => {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth' });
};

export function ProveedorInterfaz({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [producto, setProducto] = useState<Producto | null>(null);
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [verTodo, setVerTodo] = useState(false);
  const [anuncio, setAnuncio] = useState('');
  const par = useRef(false);

  const cerrar = useCallback(() => setPanel(null), []);
  const verProducto = useCallback((x: Producto) => { setProducto(x); setPanel('opciones'); }, []);
  const mostrarTienda = useCallback((f: Filtro, todo = true) => {
    setPanel(null); setFiltro(f); setVerTodo(todo);
    // espera a que el panel se cierre y la cuadrícula cambie de alto
    requestAnimationFrame(() => requestAnimationFrame(() => irA('tienda')));
  }, []);
  // el espacio alterno obliga al lector a repetir mensajes iguales
  const anunciar = useCallback((t: string) => { par.current = !par.current; setAnuncio(t + (par.current ? '\u00a0' : '')); }, []);

  const valor = useMemo(
    () => ({ panel, abrir: setPanel, cerrar, producto, verProducto, filtro, verTodo, mostrarTienda, anunciar, anuncio }),
    [panel, cerrar, producto, verProducto, filtro, verTodo, mostrarTienda, anunciar, anuncio],
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
export const useInterfaz = () => {
  const c = useContext(Contexto);
  if (!c) throw new Error('useInterfaz necesita ProveedorInterfaz');
  return c;
};
