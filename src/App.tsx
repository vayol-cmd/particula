import { useEffect } from 'react';
import './estilos/base.css';
import { Carrito } from './componentes/carrito/Carrito';
import { Cabecera } from './componentes/estructura/Cabecera';
import { Pie } from './componentes/estructura/Pie';
import { Categorias } from './componentes/home/Categorias';
import { ComoComprar } from './componentes/home/ComoComprar';
import { Hero } from './componentes/home/Hero';
import { Preguntas } from './componentes/home/Preguntas';
import { Sobre } from './componentes/home/Sobre';
import { Tienda } from './componentes/home/Tienda';
import { Buscador } from './componentes/producto/Buscador';
import { Opciones } from './componentes/producto/Opciones';
import { ProveedorInterfaz, useInterfaz } from './estado/interfaz';
import { ScrollTrigger } from './lib/movimiento';

function Home() {
  const { filtro, verTodo } = useInterfaz();
  // la cuadrícula cambia de alto al filtrar: recalcula los puntos de scroll
  useEffect(() => ScrollTrigger.refresh(), [filtro, verTodo]);
  return (
    <main id="contenido">
      <Hero /><Categorias /><Tienda /><Sobre /><ComoComprar /><Preguntas />
    </main>
  );
}

const Anuncios = () => <div className="solo-lector" role="status">{useInterfaz().anuncio}</div>;

export function App() {
  return (
    <ProveedorInterfaz>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Cabecera />
      <Home />
      <Pie />
      <Buscador /><Opciones /><Carrito />
      <Anuncios />
    </ProveedorInterfaz>
  );
}
