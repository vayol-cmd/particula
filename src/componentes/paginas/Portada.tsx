import type { ReactNode } from 'react';
import { publico } from '../../lib/publico';
import './Portada.css';

/** Cabecera azul de las páginas internas: la foto se abre como una lente, igual que en el Home. */
export const Portada = ({ foto, children, clase = '' }: { foto: string; children: ReactNode; clase?: string }) => (
  <header className={`portada ${clase}`}>
    <div className="portada__texto">{children}</div>
    <div key={foto} className="portada__foto" aria-hidden="true">
      <picture>
        <source media="(max-width: 899px)" srcSet={publico(`/fotos/${foto}-m.webp`)} />
        <img src={publico(`/fotos/${foto}.webp`)} width="2000" height="1125" alt="" fetchPriority="high" />
      </picture>
    </div>
  </header>
);
