import { publico } from '../lib/publico';

/** Todos los textos editables del sitio. */
export const TEXTOS = {
  hero: {
    titulo: ['Todo empieza', 'con una', 'partícula.'],
    bajada: 'Explora insumos, activos y cosmética. Arma tu pedido y envíalo por WhatsApp.',
    cta: 'Ver productos',
  },
  categorias: { titulo: 'Explora por categoría' },
  productos: {
    titulo: 'Explora la tienda',
    aviso: 'Catálogo de demostración. Los productos y precios son de prueba.',
  },
  sobre: {
    titulo: ['La ciencia', 'de lo simple.'],
    texto: 'Encuentra lo que buscas, compara presentaciones y elige la cantidad que necesitas.',
    enlace: 'Conoce partícula',
  },
  comprar: {
    titulo: 'Cómo comprar',
    pasos: [
      { titulo: 'Elige tus productos', texto: 'Busca por nombre o categoría y selecciona la presentación que necesitas.' },
      { titulo: 'Revisa tu carrito', texto: 'Cambia cantidades, quita productos y mira el subtotal antes de seguir.' },
      { titulo: 'Envía tu pedido por WhatsApp', texto: 'El mensaje ya va escrito. Coordinamos contigo el pago y la entrega.' },
    ],
  },
  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      { tema: 'Presentaciones', foto: publico('/fotos/productos/glicerina.webp'), p: '¿Cómo elijo la presentación de un producto?', r: 'Si un producto tiene varias presentaciones, verás el botón «Ver opciones». Ahí comparas el precio y la disponibilidad de cada una antes de agregarla al carrito.' },
      { tema: 'Cambios al pedido', foto: publico('/fotos/productos/crema-base.webp'), p: '¿Puedo cambiar mi pedido antes de enviarlo?', r: 'Sí. En el carrito puedes sumar o restar unidades y eliminar productos. El subtotal se actualiza al instante, y tu selección se guarda si cierras la página.' },
      { tema: 'Envío por WhatsApp', foto: publico('/fotos/gotas-m.webp'), p: '¿Mi pedido queda hecho al abrir WhatsApp?', r: 'Todavía no. WhatsApp se abre con el mensaje escrito y tú pulsas Enviar. Desde ahí confirmamos contigo la disponibilidad y el total.' },
      { tema: 'Pago y entrega', foto: publico('/fotos/productos/tarro-vidrio.webp'), p: '¿Cómo pago y cómo recibo mi pedido?', r: 'El pago y la entrega se coordinan en la conversación de WhatsApp. En este sitio no se hacen cobros.' },
      { tema: 'Cuenta', foto: publico('/fotos/productos/gel-base.webp'), p: '¿Necesito crear una cuenta?', r: 'No. Eliges tus productos y envías el pedido, sin registro.' },
      { tema: 'Precio por confirmar', foto: publico('/fotos/productos/vitamina-e.webp'), p: '¿Qué significa «Precio por confirmar»?', r: 'Puedes agregar el producto al carrito y te confirmamos el valor por WhatsApp antes de cerrar el pedido.' },
    ],
  },
  tienda: {
    titulo: 'Todos los productos',
    bajada: 'Insumos, activos y cosmética en un solo lugar.',
    vacio: 'No encontramos productos con esa selección.',
  },
  /** Texto provisional: describe solo cómo funciona la tienda. */
  nosotros: {
    titulo: ['La ciencia', 'de lo simple.'],
    que: { titulo: '¿Qué es Partícula?', texto: 'Partícula reúne insumos, activos y cosmética en una tienda fácil de recorrer. Eliges lo que necesitas y cerramos el pedido contigo.' },
    filosofia: {
      titulo: 'Nuestra filosofía',
      frase: 'Mostrar lo esencial.',
      texto: 'Qué es cada producto, en qué presentación viene y cuánto cuesta. Si un dato está por confirmar, te lo decimos antes de cerrar el pedido.',
    },
    valores: [
      { titulo: 'Claridad', texto: 'Ves la presentación, el precio y la disponibilidad antes de agregar un producto.', foto: 'insumos' },
      { titulo: 'Libertad', texto: 'Compras sin crear una cuenta y cambias tu pedido las veces que quieras.', foto: 'activos' },
      { titulo: 'Cercanía', texto: 'Confirmamos contigo el total, el pago y la entrega por WhatsApp.', foto: 'cosmetica' },
    ],
    cierre: { titulo: 'Todo empieza con una partícula.', cta: 'Explorar productos' },
  },
  contacto: {
    titulo: '¿En qué podemos ayudarte?',
    bajada: 'Elige un tema. Te llevamos a WhatsApp con el mensaje ya escrito.',
    temas: [
      { nombre: 'Consulta general', mensaje: 'Hola, partícula. Tengo una consulta.' },
      { nombre: 'Un producto', mensaje: 'Hola, partícula. Quisiera consultar la disponibilidad de un producto.' },
      { nombre: 'Pago y entrega', mensaje: 'Hola, partícula. Quisiera conocer las opciones de pago y entrega.' },
    ],
  },
  nada: { titulo: 'Esta página no existe.', texto: 'Puede que el enlace haya cambiado. Tu carrito sigue guardado.' },
} as const;
