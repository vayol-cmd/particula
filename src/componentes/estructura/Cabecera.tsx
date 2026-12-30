import { publico } from '../../lib/publico';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIAS } from '../../datos/catalogo';
import { useCarrito } from '../../estado/carrito';
import { useInterfaz, type Filtro } from '../../estado/interfaz';
import { contar } from '../../lib/pedido';
import { unidades } from '../../lib/formato';
import { Icono } from '../base/Icono';
import { Panel } from '../base/Panel';
import './Cabecera.css';

const TIENDA: { id: Filtro; nombre: string }[] = [{ id: 'todos', nombre: 'Todos los productos' }, ...CATEGORIAS];

export function Cabecera() {
  const { panel, abrir, cerrar, mostrarTienda } = useInterfaz();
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
          <a className="cabecera__logo" href="#inicio" aria-label="Partícula, volver al inicio">
            <img src={publico('/marca/Particula_Logotipo_Marfil.svg')} width="950" height="272" alt="" />
          </a>
          <nav className="cabecera__nav" aria-label="Principal">
            <MenuTienda elegir={(f) => mostrarTienda(f)} />
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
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
            {TIENDA.map((t) => <li key={t.id}><button type="button" className="menu__grande" onClick={() => mostrarTienda(t.id)}>{t.nombre}</button></li>)}
          </ul>
          <ul className="menu__resto">
            <li><button type="button" onClick={() => abrir('buscar')}><Icono nombre="buscar" />Buscar</button></li>
            <li><a href="#nosotros" onClick={cerrar}>Nosotros</a></li>
            <li><a href="#como-comprar" onClick={cerrar}>Cómo comprar</a></li>
            <li><a href="#contacto" onClick={cerrar}>Contacto</a></li>
          </ul>
        </nav>
      </Panel>
    </>
  );
}

function MenuTienda({ elegir }: { elegir: (f: Filtro) => void }) {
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
      <button ref={boton} type="button" aria-expanded={abierto} aria-controls="desplegable-tienda" onClick={() => setAbierto((a) => !a)}>
        Tienda<Icono nombre="abajo" tamano={18} />
      </button>
      <ul id="desplegable-tienda" className="desplegable__lista" data-abierto={abierto || undefined}>
        {TIENDA.map((t) => (
          <li key={t.id}><button type="button" onClick={() => { setAbierto(false); elegir(t.id); }}>{t.nombre}</button></li>
        ))}
      </ul>
    </div>
  );
}
