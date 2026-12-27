# Guía para quien recibe este proyecto

La página ya funciona: el cliente arma el pedido y lo manda por WhatsApp. No está conectada a ninguna cuenta de Firebase. Conectar una es opcional y activa el seguimiento en vivo, el chat y los paneles de cocina y repartidor.

## 1. Cambie los datos del negocio (obligatorio)
Abra `config.js` y cambie:

- `whatsapp`: **si no lo cambia, los pedidos le llegan al dueño anterior.**
- `sinpe`: **si no lo cambia, la plata le llega al dueño anterior.**
- `cocina`: latitud y longitud de su cocina. De ahí se mide la zona de 5 km.
- `direccion` y `buscarEnMapa`: lo que ve el cliente para llegar.
- `PRECIO_COMIDA`, `PRECIO_GASEOSA`, `minimo` y `menu`. Los ingredientes son de ejemplo.

## 2. Publique la página
En GitHub: **Settings → Pages → Deploy from a branch**. Escoja la rama principal y la carpeta `/ (root)`. Si el repositorio cambia de dueño, la dirección de la página también cambia: revísela ahí mismo.

## 3. Conecte Firebase (opcional, plan gratuito)
Firebase es un servicio de Google que comunica los teléfonos del cliente, la cocina y el repartidor.

1. En https://console.firebase.google.com cree un proyecto con **su** cuenta de Google.
2. **Authentication → Sign-in method**: active *Anónimo* y *Correo electrónico/contraseña*.
3. **Realtime Database → Crear base de datos**, en modo bloqueado.
4. En la pestaña **Reglas**, borre lo que hay, pegue todo `firebase-reglas.json` y publique. **No se salte este paso:** las reglas evitan que un extraño lea los datos de los clientes.
5. **Authentication → Users → Add user**: cree una cuenta para la cocina y otra para el repartidor. Copie el *UID* (código de identificación) de cada una.
6. En **Realtime Database → Datos**, cree `staff`, y adentro cada UID con el valor `true` (tipo booleano, no texto).
7. **Configuración del proyecto → Tus apps → Web**: registre la página y copie el bloque `const firebaseConfig = { ... };`.
8. En `firebase-config.js`, reemplace la línea `const firebaseConfig = null;` por ese bloque. Confirme que incluya `databaseURL`. Si no aparece, copie la dirección que sale arriba en **Realtime Database → Datos**.
9. **Authentication → Settings → Authorized domains**: agregue el dominio de la página, por ejemplo `suusuario.github.io`.

## 4. Compruebe que quedó conectado
1. Abra `cocina.html`. Si pide correo y contraseña, conectó. Si dice "MODO PRUEBA", no conectó; el aviso dice si falta algún dato.
2. Entre con la cuenta de cocina. Estando en la cocina, toque "Fijar aquí la ubicación de la cocina".
3. Haga un pedido desde otro teléfono. Debe aparecer en la cocina y, si es entrega, también en `repartidor.html` cuando se empieza a cocinar.

Con Firebase conectado, el pedido entra al panel de cocina y además se abre WhatsApp con el pedido escrito. La página no pide el número del cliente: queda en el chat de WhatsApp. Para saber de quién es cada chat, compare el número de pedido (por ejemplo `#a1b2c`), que sale igual en el mensaje y en el panel.

## Para desconectarlo
Vuelva a poner `const firebaseConfig = null;`. La página sigue funcionando por WhatsApp.

## Cada vez que cambie algo
En `index.html`, `cocina.html` y `repartidor.html`, suba el número de `?v=3` a `?v=4`, luego `?v=5`, y así. Eso obliga a los celulares a bajar los archivos nuevos. Si no lo hace, durante unos minutos algunos clientes pueden ver el menú vacío.
