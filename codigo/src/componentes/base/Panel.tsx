import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icono } from './Icono';
import './Panel.css';

const SALIDA = 200;

/**
 * Diálogo modal sobre <dialog>: el navegador se ocupa de atrapar el foco,
 * de Escape y de devolver el foco al control que lo abrió.
 */
export function Panel({ abierto, cerrar, titulo, lado, children, className = '' }: {
  abierto: boolean; cerrar: () => void; titulo: ReactNode; lado: 'derecha' | 'izquierda' | 'centro' | 'arriba'; children: ReactNode; className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current!;
    if (abierto) {
      delete d.dataset.cerrando;
      if (!d.open) d.showModal();
      return;
    }
    if (!d.open) return;
    d.dataset.cerrando = '';
    const t = setTimeout(() => { delete d.dataset.cerrando; d.close(); }, SALIDA);
    return () => clearTimeout(t);
  }, [abierto]);

  return (
    <dialog
      ref={ref} className={`panel panel--${lado} ${className}`} aria-labelledby={id}
      onCancel={(e) => { e.preventDefault(); cerrar(); }}
      onClose={() => { if (abierto) cerrar(); }}
      onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}
    >
      <div className="panel__hoja">
        <header className="panel__cabeza">
          <h2 id={id} className="panel__titulo">{titulo}</h2>
          <button type="button" className="boton-icono" onClick={cerrar} aria-label="Cerrar"><Icono nombre="cerrar" /></button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
