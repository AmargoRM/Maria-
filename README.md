# Todo a 1500

Comida rápida tica, toda a ₡1500; gaseosa de 600 ml a ₡1000. Pedido mínimo: 2 comidas. Entrega o retiro en el local. Envío gratis a 5 km de Santa Gertrudis Sur, Grecia.

| Pantalla | Archivo | Quién la usa |
|---|---|---|
| Menú, pedido y seguimiento | `index.html` | Cliente |
| Pedidos entrantes | `cocina.html` | Cocina |
| Entregas y GPS | `repartidor.html` | Repartidor |

## Recibir y poner en marcha el proyecto
Todos los pasos están en [ENTREGA.md](ENTREGA.md).

## Pagos
El cliente que paga por SINPE escribe el número de comprobante. La cocina o el repartidor **revisan el banco** y tocan "Confirmar pago". La web no puede verificar el SINPE sola.

## Límites
- WhatsApp: los botones abren el mensaje ya escrito y la persona toca "Enviar". El envío automático requiere WhatsApp Business API (de pago).
- GPS del repartidor: la página debe quedar abierta con la pantalla encendida. Como respaldo, comparta "ubicación en tiempo real" por WhatsApp.
- La distancia es en línea recta, no por carretera.
- Cualquiera puede crear un pedido falso. Confirme por WhatsApp antes de cocinar pedidos grandes.
