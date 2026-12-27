// ============ CONEXIÓN CON FIREBASE (seguimiento en vivo, chat y panel de cocina) ============
// Mientras diga "null", la página funciona sin Firebase: los pedidos llegan solo por WhatsApp.
//
// Para conectarla: siga los pasos de ENTREGA.md y reemplace la línea de abajo por el bloque
// que da Firebase. Tiene que quedar parecido a esto, con sus propios datos:
//
//   const firebaseConfig = {
//     apiKey: "...",
//     authDomain: "...",
//     databaseURL: "https://...",   <- obligatorio: sin esta línea no conecta
//     projectId: "...",
//     appId: "..."
//   };
//
// Estos datos no son secretos: la protección está en las reglas (firebase-reglas.json).
const firebaseConfig = null;
