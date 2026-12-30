import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Producto } from '../datos/catalogo';

export type Panel = 'carrito' | 'buscar' | 'menu' | 'opciones' | 'filtros' | null;

type Interfaz = {
  panel: Panel; abrir: (p: Exclude<Panel, 'opciones' | null>) => void; cerrar: () => void;
  producto: Producto | null; verOpciones: (p: Producto) => void;
  anunciar: (texto: string) => void; anuncio: string;
};
const Contexto = createContext<Interfaz | null>(null);

export function ProveedorInterfaz({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [producto, setProducto] = useState<Producto | null>(null);
  const [anuncio, setAnuncio] = useState('');
  const par = useRef(false);

  const cerrar = useCallback(() => setPanel(null), []);
  const verOpciones = useCallback((x: Producto) => { setProducto(x); setPanel('opciones'); }, []);
  // el espacio alterno obliga al lector a repetir mensajes iguales
  const anunciar = useCallback((t: string) => { par.current = !par.current; setAnuncio(t + (par.current ? '\u00a0' : '')); }, []);

  const valor = useMemo(() => ({ panel, abrir: setPanel, cerrar, producto, verOpciones, anunciar, anuncio }), [panel, cerrar, producto, verOpciones, anunciar, anuncio]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
export const useInterfaz = () => {
  const c = useContext(Contexto);
  if (!c) throw new Error('useInterfaz necesita ProveedorInterfaz');
  return c;
};
