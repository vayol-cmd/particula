import { Enlace } from '../../lib/ruta';
import './Migas.css';

export const Migas = ({ pasos, actual }: { pasos: { a: string; nombre: string }[]; actual: string }) => (
  <nav className="migas" aria-label="Ruta de navegación">
    <ol>
      {pasos.map((p) => <li key={p.a}><Enlace a={p.a}>{p.nombre}</Enlace></li>)}
      <li aria-current="page">{actual}</li>
    </ol>
  </nav>
);
