/** Configuración editable del sitio. Los campos `null` se mantienen ocultos. */

/** Número provisional, en formato internacional sin signos. */
export const WHATSAPP_NUMBER = '593991184729';
export const WHATSAPP_VISIBLE = '+593 99 118 4729';

/** Cambiar a `false` al cargar el inventario real: quita avisos y «Pedido de prueba». */
export const CATALOGO_DE_DEMOSTRACION = true;

/** Datos por confirmar: al darles valor aparecen en el pie de página. */
export const DATOS_POR_CONFIRMAR: Record<
  'envios' | 'cambios' | 'privacidad' | 'terminos' | 'horarios' | 'instagram' | 'facebook',
  { texto: string; href?: string } | null
> = {
  envios: null, cambios: null, privacidad: null, terminos: null,
  horarios: null, instagram: null, facebook: null,
};
