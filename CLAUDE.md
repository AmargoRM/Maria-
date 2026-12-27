# Todo a 1500 (web de comida rápida, Grecia, Costa Rica)

La persona dueña no programa. Responder en español, directo, sin pedirle pasos que Claude pueda hacer solo.

## Decisiones tomadas
- Comida a precio único y gaseosa de 600 ml (única bebida) a ₡1000; pedido mínimo: 2 comidas. Precios y mínimo se cambian solo en `config.js`.
- Envío gratis a 5 km de Santa Gertrudis Sur (punto aproximado). Referencia: la iglesia.
- El cliente elige entrega o retiro en el local. GPS obligatorio solo para entrega. WhatsApp y SINPE: ver `config.js`.
- Todo pedido sale por WhatsApp, con o sin Firebase. No pedir el teléfono del cliente: queda en el chat.
- Los campos del pedido salen vacíos: sin textos de ejemplo ni datos recordados.
- Publicada con GitHub Pages desde la rama `claude/sweet-bohr-ozza07`.

## Estado
- Funciona solo por WhatsApp. Seguimiento en vivo, chat y pagos en la web están listos pero requieren Firebase. Se conecta en `firebase-config.js` (pasos en `ENTREGA.md`).
- Amargo va a entregar la repo a otra persona: no vincular ningún Firebase suyo. Lo conecta quien la reciba.
- Rediseño tipo app con botón Volver: hecho.
- Fotos generadas con IA en 5 platos; patacones, empanada y gaseosa usan dibujo. La persona pidió no generar más fotos.
- Las comidas son básicas y baratas: nada de imágenes ni diseño "gourmet".

## Al publicar
Subir el número `?v=` en los tres `.html` cada vez que cambie un `.js` o `.css`. Sin eso el celular mezcla la página nueva con archivos viejos guardados y el menú sale vacío (pasó el 2026-12-27).

## Pruebas
No hay pruebas en la repo. El seguimiento en vivo se probó completo con el emulador de Firebase (cliente, cocina, repartidor, pago y chat): funciona, solo falta la cuenta real. Probar con Playwright el pedido completo antes de subir.
