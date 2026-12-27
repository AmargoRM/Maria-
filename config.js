// ============ ÚNICO ARCHIVO QUE HAY QUE EDITAR ============
// Precios en colones. Al cambiarlos aquí, cambian en toda la página (el logo es un dibujo aparte: logo.svg).
const PRECIO_COMIDA = 1500;
const PRECIO_GASEOSA = 1000;

window.CFG = {
  nombre: `Todo a ${PRECIO_COMIDA}`,
  precio: PRECIO_COMIDA,

  // WhatsApp del negocio: 506 + 8 dígitos, sin espacios. Ejemplo: "50688887777"
  whatsapp: "50664430804",
  // Número de SINPE Móvil. Ejemplo: "8888-7777"
  sinpe: "6443-0804",

  // Punto APROXIMADO de Santa Gertrudis Sur. Se corrige desde el panel de cocina.
  cocina: { lat: 10.0500, lng: -84.3050 },
  radioKm: 5,
  minimo: 2, // cantidad mínima de productos por pedido
  bebidaCuenta: false, // true: la gaseosa también cuenta para el mínimo

  // Cómo llegar. "buscarEnMapa" es lo que se busca en Waze y Google Maps.
  direccion: "Referencia: iglesia de Santa Gertrudis Sur, Grecia, Alajuela.",
  buscarEnMapa: "Iglesia de Santa Gertrudis Sur, Grecia, Costa Rica",

  // Toda la comida vale lo mismo. Porciones e ingredientes de EJEMPLO: cámbielos por los reales.
  // Para usar una foto real: súbala a la carpeta fotos y cambie el nombre en "img".
  menu: [
    { id: "chifrijo",   emoji: "🥣", n: "Mini chifrijo",              d: "Arroz, frijoles, chicharrón y pico de gallo", p: PRECIO_COMIDA,
      img: "fotos/chifrijo.jpg", ing: "Arroz, frijoles rojos, chicharrón de cerdo, pico de gallo (tomate, cebolla, culantro, limón) y aguacate." },
    { id: "tacos",      emoji: "🌮", n: "Taco tico",        d: "Con repollo, salsa rosada y mostaza",         p: PRECIO_COMIDA,
      img: "fotos/tacos.jpg", ing: "Tortilla de maíz frita, carne, repollo, salsa rosada (mayonesa y salsa de tomate) y mostaza." },
    { id: "salchipapa", emoji: "🍟", n: "Salchipapa pequeña",            d: "Papas fritas, salchicha y salsas",            p: PRECIO_COMIDA,
      img: "fotos/salchipapa.jpg", ing: "Papas fritas, salchicha, salsa rosada y salsa de tomate." },
    { id: "patacones",  emoji: "🍌", n: "Patacones (3)",     d: "Con frijoles molidos y queso",             p: PRECIO_COMIDA,
      img: "fotos/patacones.svg", ing: "Plátano verde frito, frijoles molidos y queso." },
    { id: "burger",     emoji: "🍔", n: "Mini hamburguesa", d: "Carne, queso y natilla",               p: PRECIO_COMIDA,
      img: "fotos/burger.jpg", ing: "Pan con ajonjolí, carne de res, queso, lechuga, tomate y natilla." },
    { id: "gallos",     emoji: "🫓", n: "Gallos (2)",             d: "Picadillo de papa, salchichón o queso",       p: PRECIO_COMIDA,
      img: "fotos/gallos.jpg", ing: "Tortilla de maíz con picadillo de papa, salchichón o queso, y culantro." },
    { id: "empanada",   emoji: "🥟", n: "Empanada de queso",      d: "De maíz, recién frita",                       p: PRECIO_COMIDA,
      img: "fotos/empanada.svg", ing: "Masa de maíz y queso, frita en aceite." },
    { id: "gaseosa",    emoji: "🥤", n: "Gaseosa 600 ml",         d: "Escriba el sabor en la nota",                 p: PRECIO_GASEOSA, bebida: true,
      img: "fotos/gaseosa.svg", ing: "Bebida embotellada. Sabor según disponibilidad." },
  ],

  // Pegue aquí la configuración de Firebase (ver README). Con null funciona en MODO PRUEBA.
  firebase: null,
};
