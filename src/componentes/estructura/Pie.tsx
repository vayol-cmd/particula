import { publico } from '../../lib/publico';
import { DATOS_POR_CONFIRMAR, WHATSAPP_VISIBLE } from '../../config/sitio';
import { CATEGORIAS } from '../../datos/catalogo';
import { useInterfaz, type Filtro } from '../../estado/interfaz';
import { CONSULTA_GENERAL, enlaceWhatsApp } from '../../lib/pedido';
import { Icono } from '../base/Icono';
import './Pie.css';

type Clave = keyof typeof DATOS_POR_CONFIRMAR;
const Dato = ({ de }: { de: Clave }) => {
  const d = DATOS_POR_CONFIRMAR[de];
  return d && <li>{d.href ? <a href={d.href}>{d.texto}</a> : d.texto}</li>;
};

export function Pie() {
  const { mostrarTienda } = useInterfaz();
  const tienda: { id: Filtro; nombre: string }[] = [{ id: 'todos', nombre: 'Todos los productos' }, ...CATEGORIAS];
  return (
    <footer id="contacto" className="pie">
      <div className="contenedor">
        <div className="pie__contacto">
          <h2>¿En qué podemos ayudarte?</h2>
          <div>
            <a className="boton boton--lima" href={enlaceWhatsApp(CONSULTA_GENERAL)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp<Icono nombre="flecha" className="flecha" /></a>
            <p>{WHATSAPP_VISIBLE}</p>
          </div>
        </div>
        <div className="pie__enlaces">
          <nav aria-labelledby="pie-tienda">
            <h3 id="pie-tienda">Tienda</h3>
            <ul>{tienda.map((t) => <li key={t.id}><button type="button" onClick={() => mostrarTienda(t.id)}>{t.nombre}</button></li>)}</ul>
          </nav>
          <nav aria-labelledby="pie-ayuda">
            <h3 id="pie-ayuda">Ayuda</h3>
            <ul>
              <li><a href="#como-comprar">Cómo comprar</a></li>
              <li><a href="#preguntas">Preguntas frecuentes</a></li>
              <Dato de="envios" /><Dato de="cambios" />
            </ul>
          </nav>
          <nav aria-labelledby="pie-marca">
            <h3 id="pie-marca">Partícula</h3>
            <ul><li><a href="#nosotros">Nosotros</a></li><Dato de="horarios" /><Dato de="instagram" /><Dato de="facebook" /></ul>
          </nav>
        </div>
        <img className="pie__logo" src={publico('/marca/Particula_Logotipo_Marfil.svg')} width="950" height="272" alt="Partícula" loading="lazy" />
        <ul className="pie__legal"><li>© 2026 Partícula</li><Dato de="privacidad" /><Dato de="terminos" /></ul>
      </div>
    </footer>
  );
}
