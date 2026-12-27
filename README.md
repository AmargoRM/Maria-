# Todo a 1500

Comida rápida tica, toda a ₡1500; gaseosa de 600 ml a ₡1000. Pedido mínimo: 2 comidas. Entrega o retiro en el local. Envío gratis a 5 km de Santa Gertrudis Sur, Grecia.

| Pantalla | Archivo | Quién la usa |
|---|---|---|
| Menú, pedido y seguimiento | `index.html` | Cliente |
| Pedidos entrantes | `cocina.html` | Cocina |
| Entregas y GPS | `repartidor.html` | Repartidor |

## Antes de vender
1. En `config.js`: ponga `whatsapp`, `sinpe` y los precios reales.
2. Active Firebase (abajo). Sin eso está en **modo prueba**: cada teléfono solo ve lo suyo.
3. En `cocina.html`, estando en la cocina, toque "Fijar aquí la ubicación".

## Pagos
El cliente que paga por SINPE escribe el número de comprobante. La cocina o el repartidor **revisan el banco** y tocan "Confirmar pago". La web no puede verificar el SINPE sola.

## Activar el tiempo real (Firebase, plan gratuito)
1. En https://console.firebase.google.com cree un proyecto.
2. **Authentication → Sign-in method**: active *Anónimo* y *Correo/contraseña*.
3. **Realtime Database → Crear**, en modo bloqueado.
4. En la pestaña **Reglas**, pegue todo `firebase-reglas.json` y publique.
5. **Authentication → Users → Add user**: cree las cuentas de cocina y repartidor. Copie el *UID* de cada una.
6. En **Realtime Database → Datos**, cree `staff/<UID> = true` (tipo booleano) para cada cuenta.
7. **Configuración del proyecto → Tus apps → Web**: copie el objeto `firebaseConfig` en `firebase:` dentro de `config.js`. Debe incluir `databaseURL`.
8. **Authentication → Settings → Authorized domains**: agregue el dominio donde publique la web.

## Límites
- WhatsApp: los botones abren el mensaje ya escrito y la persona toca "Enviar". El envío automático requiere WhatsApp Business API (de pago).
- GPS del repartidor: la página debe quedar abierta con la pantalla encendida. Como respaldo, comparta "ubicación en tiempo real" por WhatsApp.
- La distancia es en línea recta, no por carretera.
- Cualquiera puede crear un pedido falso. Confirme por WhatsApp antes de cocinar pedidos grandes.
