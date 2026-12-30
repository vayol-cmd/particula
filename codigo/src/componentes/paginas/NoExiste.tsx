import { TEXTOS } from '../../config/textos';
import { Enlace } from '../../lib/ruta';
import { Icono } from '../base/Icono';
import { Portada } from './Portada';

export const NoExiste = () => (
  <Portada foto="gotas" clase="portada--tienda portada--nada">
    <h1>{TEXTOS.nada.titulo}</h1>
    <p className="portada__bajada">{TEXTOS.nada.texto}</p>
    <Enlace className="boton boton--lima" style={{ marginTop: 24 }} a="/tienda/">Ir a la tienda<Icono nombre="flecha" className="flecha" /></Enlace>
  </Portada>
);
