import type { Producto } from '../../datos/catalogo';

export const ImagenProducto = ({ producto, className }: { producto: Producto; className?: string }) =>
  <img className={className} src={producto.imagen} alt="" width="720" height="720" loading="lazy" decoding="async" />;
