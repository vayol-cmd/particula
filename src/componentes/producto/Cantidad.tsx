import { MAXIMO } from '../../lib/pedido';
import { Icono } from '../base/Icono';

export function Cantidad({ valor, cambiar, de }: { valor: number; cambiar: (n: number) => void; de: string }) {
  return (
    <div className="cantidad" role="group" aria-label={`Cantidad de ${de}`}>
      <button type="button" onClick={() => cambiar(valor - 1)} disabled={valor <= 1} aria-label="Restar una unidad"><Icono nombre="menos" tamano={18} /></button>
      <output aria-live="polite">{valor}</output>
      <button type="button" onClick={() => cambiar(valor + 1)} disabled={valor >= MAXIMO} aria-label="Sumar una unidad"><Icono nombre="mas" tamano={18} /></button>
    </div>
  );
}
