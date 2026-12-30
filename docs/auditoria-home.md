# Auditoría del Home · tercera ronda · 30 de diciembre de 2026

Cambios de esta ronda: el tramo azul vacío ahora abre las categorías dentro de la boca del frasco; «La ciencia / de lo simple.» va en dos líneas; Cómo comprar muestra un paso a la vez; Preguntas frecuentes muestra una respuesta a la vez, con temas como pestañas.

| Prueba | Resultado |
| --- | --- |
| Pedido, búsqueda, carrito, teclado, preguntas y WhatsApp (sin enviar) | todas pasan |
| axe en escritorio, móvil, carrito y ficha | 0 problemas |
| Desbordes en 1440, 1024, 768, 390 y 320 px | ninguno |
| Cómo comprar en 7 tamaños, de 320x568 a 2560x1300 y móvil horizontal | cabe completo |
| Recorrido revisado en ventana ancha | 2240x1030 |
| Móvil con red lenta y CPU x4 | contenido principal en 1 s o menos; 458 KB al abrir |
| Scroll | p95 de 17 ms |
| Movimiento reducido | página estática, los tres pasos a la vista |

El pedido de ejemplo de Cómo comprar usa productos y precios de demostración del catálogo.

# Segunda ronda · 30 de diciembre de 2026

axe-core y pruebas propias en Chrome sobre la versión con fotografía.

| Prueba | Resultado |
| --- | --- |
| Pedido, búsqueda, carrito, teclado y WhatsApp (sin enviar) | todas pasan |
| axe en escritorio, móvil, carrito y ficha | 0 problemas |
| Desbordes en 1440, 1024, 768, 390 y 320 px | ninguno |
| Móvil con red lenta y CPU x4 | contenido principal en 0,8 s; 420 KB al abrir; sin saltos visibles |
| Scroll | p95 de 17 a 18 ms; un cuadro aislado de 188 ms en móvil simulado y otro de 73 ms en escritorio |
| Movimiento reducido | página estática, sin recorrido fijo |

Donde el prompt limitaba el paralaje a 24 px, manda el pedido posterior de más inmersión. El scroll sigue siendo nativo. En Firefox, las fotos de productos y las categorías en móvil aparecen sin animación de entrada si no admite `animation-timeline`.

# Primera ronda: notas que siguen vigentes

## Corregido durante la auditoría

- Desborde de 11 px en 320 px por el nombre «Cosmética».
- El botón Buscar no tenía nombre accesible en móvil.
- El titular «La ciencia de lo simple.» empezaba con contraste de 2,2:1.
- La cabecera compacta animaba la altura; ahora usa `transform`.
- Los paneles usaban keyframes; ahora son transiciones que pueden interrumpirse.
- La foto de la ficha no se veía en móvil.

## Avisos revisados que se mantienen

- Impeccable señala el fondo crema. Lo pide el prompt de marca.
- Epic design marca 5 fallos en su validador, que busca capas `.scene`/`data-depth`, GSAP por CDN y un enlace de salto en inglés dentro de un único HTML. El movimiento reducido, el enlace de salto y GSAP sí están, en archivos aparte.
- La gota acelera al caer (ease-in), como pide el prompt.

## Sin verificar

Safari, Firefox, teléfonos reales, lector de pantalla y el envío real por WhatsApp.
