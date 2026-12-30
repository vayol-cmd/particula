import { publico } from '../../lib/publico';
import { DATOS_POR_CONFIRMAR, WHATSAPP_VISIBLE } from '../../config/sitio';
import { CATEGORIAS } from '../../datos/catalogo';
import { Enlace } from '../../lib/ruta';
import { rutaTienda } from '../../lib/vistas';
import { CONSULTA_GENERAL, enlaceWhatsApp } from '../../lib/pedido';
import { Icono } from '../base/Icono';
import './Pie.css';

type Clave = keyof typeof DATOS_POR_CONFIRMAR;
const Dato = ({ de }: { de: Clave }) => {
  const d = DATOS_POR_CONFIRMAR[de];
  return d && <li>{d.href ? <a href={d.href}>{d.texto}</a> : d.texto}</li>;
};

/** `breve` omite el bloque de contacto donde la página ya lo tiene. */
export function Pie({ breve }: { breve?: boolean }) {
  const tienda = [{ a: '/tienda/', nombre: 'Todos los productos' }, ...CATEGORIAS.map((c) => ({ a: rutaTienda(c.id), nombre: c.nombre }))];
  return (
    <footer id="contacto" className="pie" data-breve={breve || undefined}>
      <div className="contenedor">
        {!breve && <div className="pie__contacto">
          <h2>¿En qué podemos ayudarte?</h2>
          <div>
            <a className="boton boton--lima" href={enlaceWhatsApp(CONSULTA_GENERAL)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp<Icono nombre="flecha" className="flecha" /></a>
            <p>{WHATSAPP_VISIBLE}</p>
          </div>
        </div>}
        {breve && <h2 className="solo-lector">Más enlaces</h2>}
        <div className="pie__enlaces">
          <nav aria-labelledby="pie-tienda">
            <h3 id="pie-tienda">Tienda</h3>
            <ul>{tienda.map((t) => <li key={t.a}><Enlace a={t.a}>{t.nombre}</Enlace></li>)}</ul>
          </nav>
          <nav aria-labelledby="pie-ayuda">
            <h3 id="pie-ayuda">Ayuda</h3>
            <ul>
              <li><Enlace a="/#como-comprar">Cómo comprar</Enlace></li>
              <li><Enlace a="/#preguntas">Preguntas frecuentes</Enlace></li>
              <Dato de="envios" /><Dato de="cambios" />
            </ul>
          </nav>
          <nav aria-labelledby="pie-marca">
            <h3 id="pie-marca">Partícula</h3>
            <ul><li><Enlace a="/nosotros/">Nosotros</Enlace></li><li><Enlace a="/contacto/">Contacto</Enlace></li><Dato de="horarios" /><Dato de="instagram" /><Dato de="facebook" /></ul>
          </nav>
        </div>
        <img className="pie__logo" src={publico('/marca/Particula_Logotipo_Marfil.svg')} width="950" height="272" alt="Partícula" loading="lazy" />
        <ul className="pie__legal"><li>© 2026 Partícula</li><Dato de="privacidad" /><Dato de="terminos" /></ul>
      </div>
    </footer>
  );
}
