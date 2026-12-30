import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { CATEGORIAS, PRODUCTOS } from '../../datos/catalogo';
import { useInterfaz, type Filtro } from '../../estado/interfaz';
import { Icono } from '../base/Icono';
import { TarjetaProducto } from '../producto/TarjetaProducto';
import './Tienda.css';

const FILTROS: { id: Filtro; nombre: string }[] = [{ id: 'todos', nombre: 'Todos' }, ...CATEGORIAS];
const EN_PORTADA = 4;

// la foto se inclina hacia el puntero
const inclinar = (e: React.PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const foto = (e.target as HTMLElement).closest('.producto')?.querySelector<HTMLElement>('.producto__foto');
  if (!foto) return;
  const r = foto.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = Math.min(1, (e.clientY - r.top) / r.height) - 0.5;
  foto.style.setProperty('--ry', `${x * 9}deg`); foto.style.setProperty('--rx', `${-y * 9}deg`);
};
const enderezar = (e: React.PointerEvent<HTMLElement>) => {
  const foto = e.currentTarget.querySelector<HTMLElement>('.producto__foto');
  foto?.style.removeProperty('--rx'); foto?.style.removeProperty('--ry');
};

export function Tienda() {
  const { filtro, verTodo, mostrarTienda, anunciar } = useInterfaz();
  const lista = PRODUCTOS.filter((x) => filtro === 'todos' || x.categoria === filtro);
  const recortada = filtro === 'todos' && !verTodo;
  const visibles = recortada ? lista.slice(0, EN_PORTADA) : lista;
  const filtrar = (f: Filtro) => {
    mostrarTienda(f);
    const n = f === 'todos' ? PRODUCTOS.length : PRODUCTOS.filter((x) => x.categoria === f).length;
    anunciar(`${n} productos`);
  };

  return (
    <section id="tienda" className="tienda contenedor" aria-labelledby="titulo-tienda">
      <div className="tienda__cabeza">
        <h2 id="titulo-tienda" className="titulo">{TEXTOS.productos.titulo}</h2>
        {recortada && (
          <button type="button" className="enlace" onClick={() => filtrar('todos')}>Ver todos<Icono nombre="flecha" tamano={20} className="flecha" /></button>
        )}
      </div>
      <div className="tienda__barra">
        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {FILTROS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => filtrar(f.id)}>{f.nombre}</button>
          ))}
        </div>
        {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
      </div>
      <ul className="cuadricula" data-recortada={recortada || undefined}>
        {visibles.map((x) => <li key={x.id} onPointerMove={inclinar} onPointerLeave={enderezar}><TarjetaProducto producto={x} /></li>)}
      </ul>
    </section>
  );
}
