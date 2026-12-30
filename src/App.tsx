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
import { Contacto } from './componentes/paginas/Contacto';
import { NoExiste } from './componentes/paginas/NoExiste';
import { Nosotros } from './componentes/paginas/Nosotros';
import { PaginaProducto } from './componentes/paginas/PaginaProducto';
import { PaginaTienda } from './componentes/paginas/PaginaTienda';
import { Buscador } from './componentes/producto/Buscador';
import { Opciones } from './componentes/producto/Opciones';
import { ProveedorInterfaz, useInterfaz } from './estado/interfaz';
import { useRuta } from './lib/ruta';
import { metaDe, vistaDe, type Vista } from './lib/vistas';

const Home = () => <><Hero /><Categorias /><Tienda /><Sobre /><ComoComprar /><Preguntas /></>;

function Pagina({ vista }: { vista: Vista }) {
  switch (vista.tipo) {
    case 'inicio': return <Home />;
    case 'tienda': return <PaginaTienda categoria={vista.categoria} />;
    case 'producto': return <PaginaProducto key={vista.producto.id} producto={vista.producto} />;
    case 'nosotros': return <Nosotros />;
    case 'contacto': return <Contacto />;
    default: return <NoExiste />;
  }
}

const Anuncios = () => <div className="solo-lector" role="status">{useInterfaz().anuncio}</div>;

export function App() {
  const vista = vistaDe(useRuta().ruta);
  const { titulo } = metaDe(vista);
  useEffect(() => { document.title = titulo; }, [titulo]);
  return (
    <ProveedorInterfaz>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Cabecera />
      <main id="contenido" tabIndex={-1}><Pagina vista={vista} /></main>
      <Pie breve={vista.tipo === 'contacto' || vista.tipo === 'nada'} />
      <Buscador /><Opciones /><Carrito />
      <Anuncios />
    </ProveedorInterfaz>
  );
}
