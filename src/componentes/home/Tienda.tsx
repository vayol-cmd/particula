import { useEffect, useState } from 'react';
import { CATALOGO_DE_DEMOSTRACION } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { CATEGORIAS, PRODUCTOS, type IdCategoria } from '../../datos/catalogo';
import { useInterfaz } from '../../estado/interfaz';
import { ScrollTrigger } from '../../lib/movimiento';
import { Enlace } from '../../lib/ruta';
import { Icono } from '../base/Icono';
import { Cuadricula } from '../producto/Cuadricula';
import './Tienda.css';

type Filtro = IdCategoria | 'todos';
const FILTROS: { id: Filtro; nombre: string }[] = [{ id: 'todos', nombre: 'Todos' }, ...CATEGORIAS];
const EN_PORTADA = 4;

export function Tienda() {
  const { anunciar } = useInterfaz();
  const [filtro, setFiltro] = useState<Filtro>('todos');
  // la cuadrícula cambia de alto al filtrar: recalcula los puntos de scroll
  useEffect(() => ScrollTrigger.refresh(), [filtro]);
  const lista = PRODUCTOS.filter((x) => filtro === 'todos' || x.categoria === filtro);
  const recortada = filtro === 'todos';
  const visibles = recortada ? lista.slice(0, EN_PORTADA) : lista;
  const filtrar = (f: Filtro) => {
    setFiltro(f);
    const n = f === 'todos' ? EN_PORTADA : PRODUCTOS.filter((x) => x.categoria === f).length;
    anunciar(`${n} productos`);
  };

  return (
    <section id="tienda" className="tienda contenedor" aria-labelledby="titulo-tienda">
      <div className="tienda__cabeza">
        <h2 id="titulo-tienda" className="titulo">{TEXTOS.productos.titulo}</h2>
        <Enlace className="enlace" a="/tienda/">Ver todos<Icono nombre="flecha" tamano={20} className="flecha" /></Enlace>
      </div>
      <div className="tienda__barra">
        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {FILTROS.map((f) => (
            <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => filtrar(f.id)}>{f.nombre}</button>
          ))}
        </div>
        {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
      </div>
      <Cuadricula productos={visibles} recortada={recortada} />
    </section>
  );
}
