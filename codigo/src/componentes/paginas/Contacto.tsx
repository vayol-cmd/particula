import { useState } from 'react';
import { DATOS_POR_CONFIRMAR, WHATSAPP_NUMBER, WHATSAPP_VISIBLE } from '../../config/sitio';
import { TEXTOS } from '../../config/textos';
import { useInterfaz } from '../../estado/interfaz';
import { enlaceWhatsApp } from '../../lib/pedido';
import { Icono } from '../base/Icono';
import { Preguntas } from '../home/Preguntas';
import { Portada } from './Portada';
import './Contacto.css';

const T = TEXTOS.contacto;

export function Contacto() {
  const { anunciar } = useInterfaz();
  const [tema, setTema] = useState(0);
  const [mensaje, setMensaje] = useState<string>(T.temas[0].mensaje);
  const [copia, setCopia] = useState<'no' | 'si' | 'fallo'>('no');
  const copiar = async () => {
    try { await navigator.clipboard.writeText('+' + WHATSAPP_NUMBER); setCopia('si'); anunciar('Número copiado.'); setTimeout(() => setCopia('no'), 2000); }
    catch { setCopia('fallo'); anunciar(`No se pudo copiar. El número es ${WHATSAPP_VISIBLE}.`); }
  };
  return (
    <>
      <Portada foto="contacto" clase="portada--contacto">
        <h1>{T.titulo}</h1>
        <p className="portada__bajada">{T.bajada}</p>
        <fieldset className="temas-contacto">
          <legend className="solo-lector">Tema de tu consulta</legend>
          {T.temas.map((t, i) => (
            <label key={t.nombre}><input type="radio" name="tema" checked={i === tema} onChange={() => { setTema(i); setMensaje(t.mensaje); }} /><span>{t.nombre}</span></label>
          ))}
        </fieldset>
        <div className="mensaje-contacto">
          <label htmlFor="mensaje">Tu mensaje</label>
          <textarea id="mensaje" rows={3} maxLength={500} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
        </div>
        <a className="boton boton--lima" href={enlaceWhatsApp(mensaje.trim() || T.temas[tema].mensaje)} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp<Icono nombre="flecha" className="flecha" /></a>
        <p className="numero-contacto">¿No se abre? Escríbenos al <strong>{WHATSAPP_VISIBLE}</strong>
          <button type="button" className="enlace" onClick={copiar}>{copia === 'si' ? 'Número copiado' : copia === 'fallo' ? 'Selecciónalo y cópialo' : 'Copiar número'}</button>
        </p>
        {DATOS_POR_CONFIRMAR.horarios && <p>{DATOS_POR_CONFIRMAR.horarios.texto}</p>}
      </Portada>
      <Preguntas />
    </>
  );
}
