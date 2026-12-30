import { nombreCategoria, PRODUCTOS, type Producto } from '../datos/catalogo';
import { normalizar } from './formato';

/** Búsqueda insensible a mayúsculas y tildes; todas las palabras deben coincidir. */
export function buscar(consulta: string, productos: Producto[] = PRODUCTOS): Producto[] {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (!palabras.length) return [];
  return productos.filter((x) => {
    const texto = normalizar([x.nombre, nombreCategoria(x.categoria), x.descripcion, ...x.presentaciones.map((v) => v.nombre)].join(' '));
    return palabras.every((w) => texto.includes(w));
  });
}
