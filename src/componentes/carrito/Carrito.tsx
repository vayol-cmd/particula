import { useEffect, useRef, useState } from 'react';
import { CATALOGO_DE_DEMOSTRACION, WHATSAPP_VISIBLE } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { carrito, useCarrito } from '../../estado/carrito';
import { useInterfaz } from '../../estado/interfaz';
import { precio, unidades } from '../../lib/formato';
import { contar, enlaceWhatsApp, lineas, mensajePedido, subtotal, textoTotal } from '../../lib/pedido';
import { Enlace } from '../../lib/ruta';
import { rutaProducto } from '../../lib/vistas';
import { Icono } from '../base/Icono';
import { Panel } from '../base/Panel';
import { Cantidad } from '../producto/Cantidad';
import { ImagenProducto } from '../producto/ImagenProducto';
import './Carrito.css';

type Aviso = 'abierto' | 'copiado' | 'sin-copiar' | null;

export function Carrito() {
  const { panel, cerrar, anunciar } = useInterfaz();
  const abierto = panel === 'carrito';
  const items = useCarrito();
  const ls = lineas(items);
  const mensaje = mensajePedido(ls);
  const [aviso, setAviso] = useState<Aviso>(null);
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => setAviso(null), [abierto, items]);

  const quitar = (clave: string, nombre: string) => {
    carrito.quitar(clave);
    anunciar(`${nombre} eliminado del carrito.`);
    // el control enfocado desaparece: el foco pasa al panel
    lista.current?.closest('dialog')?.querySelector<HTMLElement>('.panel__cabeza button')?.focus();
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(mensaje); setAviso('copiado'); } catch { setAviso('sin-copiar'); }
  };

  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo={<>Tu carrito{ls.length > 0 && <span className="carrito__cuenta"> {unidades(contar(items))}</span>}</>} lado="derecha">
      {ls.length === 0 ? (
        <div className="panel__cuerpo carrito__vacio">
          <p>Tu carrito está vacío.</p>
          <Enlace className="boton boton--lima" a="/tienda/" onClick={cerrar}>Explorar productos</Enlace>
        </div>
      ) : (
        <>
          <ul ref={lista} className="panel__cuerpo carrito__lista">
            {ls.map((l) => (
              <li key={l.clave} className="linea">
                <ImagenProducto producto={l.datos} className="miniatura" />
                <div className="linea__datos">
                  <h3><Enlace a={rutaProducto(l.datos)} onClick={cerrar}>{l.datos.nombre}</Enlace></h3>
                  <p>{l.variante.nombre}{l.variante.precio !== null && `, ${precio(l.variante.precio)} c/u`}</p>
                </div>
                <button type="button" className="boton-icono" onClick={() => quitar(l.clave, l.datos.nombre)} aria-label={`Eliminar ${l.datos.nombre}, ${l.variante.nombre}`}><Icono nombre="cerrar" tamano={18} /></button>
                <Cantidad valor={l.cantidad} cambiar={(n) => carrito.cambiar(l.clave, n)} de={`${l.datos.nombre}, ${l.variante.nombre}`} />
                <p className="linea__importe">{precio(l.importe)}</p>
              </li>
            ))}
          </ul>
          <div className="carrito__pie">
            <p className="carrito__total"><span>Subtotal de productos</span><strong aria-live="polite">{textoTotal(subtotal(ls))}</strong></p>
            {CATALOGO_DE_DEMOSTRACION && <p className="aviso">{TEXTOS.productos.aviso}</p>}
            <p className="carrito__nota" role="status">
              {aviso === 'abierto' ? <>¿No se abrió WhatsApp? Inténtalo otra vez o copia el pedido y escríbenos al <strong>{WHATSAPP_VISIBLE}</strong>. Tu carrito sigue aquí.</>
                : aviso === 'copiado' ? <>Pedido copiado. Pégalo en un chat con el <strong>{WHATSAPP_VISIBLE}</strong>.</>
                : aviso === 'sin-copiar' ? 'Tu navegador no permitió copiar. Selecciona el texto y cópialo a mano.'
                : 'Se abrirá WhatsApp con tu pedido listo. Pulsa Enviar para que lo recibamos.'}
            </p>
            {aviso === 'sin-copiar' && <textarea className="carrito__texto" readOnly value={mensaje} aria-label="Texto del pedido" onFocus={(e) => e.currentTarget.select()} />}
            <a className="boton boton--lima" href={enlaceWhatsApp(mensaje)} target="_blank" rel="noopener noreferrer" onClick={() => setTimeout(() => setAviso('abierto'), 600)}>
              Comprar por WhatsApp<Icono nombre="flecha" className="flecha" />
            </a>
            <div className="carrito__otras">
              <button type="button" className="enlace" onClick={cerrar}>Seguir comprando</button>
              <button type="button" className="enlace" onClick={copiar}>Copiar pedido</button>
            </div>
          </div>
        </>
      )}
    </Panel>
  );
}
