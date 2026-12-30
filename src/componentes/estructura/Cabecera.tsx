import { publico } from '../../lib/publico';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIAS } from '../../datos/catalogo';
import { useCarrito } from '../../estado/carrito';
import { useInterfaz } from '../../estado/interfaz';
import { Enlace, useRuta } from '../../lib/ruta';
import { rutaTienda } from '../../lib/vistas';
import { contar } from '../../lib/pedido';
import { unidades } from '../../lib/formato';
import { Icono } from '../base/Icono';
import { Panel } from '../base/Panel';
import './Cabecera.css';

const TIENDA = [{ a: '/tienda/', nombre: 'Todos los productos' }, ...CATEGORIAS.map((c) => ({ a: rutaTienda(c.id), nombre: c.nombre }))];

export function Cabecera() {
  const { panel, abrir, cerrar } = useInterfaz();
  const { ruta } = useRuta();
  const aqui = (a: string) => (ruta === a ? 'page' : undefined);
  const total = contar(useCarrito());
  const [compacta, setCompacta] = useState(false);
  const centinela = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setCompacta(!e.isIntersecting));
    o.observe(centinela.current!);
    return () => o.disconnect();
  }, []);

  return (
    <>
      <div ref={centinela} className="cabecera__centinela" aria-hidden="true" />
      <header className="cabecera" data-compacta={compacta || undefined}>
        <div className="contenedor cabecera__fila">
          <button type="button" className="boton-icono cabecera__menu" onClick={() => abrir('menu')} aria-label="Abrir menú" aria-haspopup="dialog">
            <Icono nombre="menu" />
          </button>
          <Enlace className="cabecera__logo" a="/" aria-label="Partícula, volver al inicio">
            <img src={publico('/marca/Particula_Logotipo_Marfil.svg')} width="950" height="272" alt="" />
          </Enlace>
          <nav className="cabecera__nav" aria-label="Principal">
            <MenuTienda ruta={ruta} />
            <Enlace a="/nosotros/" aria-current={aqui('/nosotros/')}>Nosotros</Enlace>
            <Enlace a="/contacto/" aria-current={aqui('/contacto/')}>Contacto</Enlace>
          </nav>
          <div className="cabecera__acciones">
            <button type="button" className="cabecera__accion cabecera__buscar" aria-label="Buscar" onClick={() => abrir('buscar')} aria-haspopup="dialog">
              <Icono nombre="buscar" /><span>Buscar</span>
            </button>
            <button type="button" className="cabecera__accion" onClick={() => abrir('carrito')} aria-haspopup="dialog" aria-label={`Carrito, ${unidades(total)}`}>
              <Icono nombre="carrito" /><span className="cabecera__texto">Carrito</span>
              <span key={total} className="cabecera__cuenta" data-lleno={total > 0 || undefined}>{total}</span>
            </button>
          </div>
        </div>
      </header>

      <Panel abierto={panel === 'menu'} cerrar={cerrar} titulo="Menú" lado="izquierda">
        <nav className="panel__cuerpo menu" aria-label="Menú">
          <p className="menu__grupo" id="menu-tienda">Tienda</p>
          <ul aria-labelledby="menu-tienda">
            {TIENDA.map((t) => <li key={t.a}><Enlace a={t.a} className="menu__grande" aria-current={aqui(t.a)} onClick={cerrar}>{t.nombre}</Enlace></li>)}
          </ul>
          <ul className="menu__resto">
            <li><Enlace a="/" aria-current={aqui('/')} onClick={cerrar}>Inicio</Enlace></li>
            <li><button type="button" onClick={() => abrir('buscar')}><Icono nombre="buscar" />Buscar</button></li>
            <li><Enlace a="/nosotros/" onClick={cerrar}>Nosotros</Enlace></li>
            <li><Enlace a="/#como-comprar" onClick={cerrar}>Cómo comprar</Enlace></li>
            <li><Enlace a="/contacto/" onClick={cerrar}>Contacto</Enlace></li>
          </ul>
        </nav>
      </Panel>
    </>
  );
}

function MenuTienda({ ruta }: { ruta: string }) {
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => { if (!caja.current?.contains(e.target as Node)) setAbierto(false); };
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [abierto]);

  return (
    <div
      ref={caja} className="desplegable"
      onKeyDown={(e) => { if (e.key === 'Escape' && abierto) { setAbierto(false); boton.current?.focus(); } }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setAbierto(false); }}
    >
      <button ref={boton} type="button" data-aqui={/^\/(tienda|producto)\//.test(ruta) || undefined} aria-expanded={abierto} aria-controls="desplegable-tienda" onClick={() => setAbierto((a) => !a)}>
        Tienda<Icono nombre="abajo" tamano={18} />
      </button>
      <ul id="desplegable-tienda" className="desplegable__lista" data-abierto={abierto || undefined}>
        {TIENDA.map((t) => (
          <li key={t.a}><Enlace a={t.a} aria-current={ruta === t.a ? 'page' : undefined} onClick={() => setAbierto(false)}>{t.nombre}</Enlace></li>
        ))}
      </ul>
    </div>
  );
}
