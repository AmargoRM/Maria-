// ============ ÚNICO ARCHIVO QUE HAY QUE EDITAR ============
window.CFG = {
  nombre: "La Soda Fantasma",
  lema: "Cocina oculta, sabor tico",

  // WhatsApp del negocio: 506 + 8 dígitos, sin espacios. Ejemplo: "50688887777"
  whatsapp: "50664430804",
  // Número de SINPE Móvil. Ejemplo: "8888-7777"
  sinpe: "6443-0804",

  // Punto APROXIMADO de Santa Gertrudis Sur. Se corrige desde el panel de cocina.
  cocina: { lat: 10.0500, lng: -84.3050 },
  radioKm: 5,

  // Precios de ejemplo en colones. Cámbielos por los reales.
  menu: [
    { id: "chifrijo",   emoji: "🥣", n: "Chifrijo",              d: "Arroz, frijoles, chicharrón y pico de gallo", p: 3500 },
    { id: "tacos",      emoji: "🌮", n: "Tacos ticos (2)",        d: "Con repollo, salsa rosada y mostaza",         p: 2500 },
    { id: "salchipapa", emoji: "🍟", n: "Salchipapas",            d: "Papas fritas, salchicha y salsas",            p: 2800 },
    { id: "patacones",  emoji: "🍌", n: "Patacones con todo",     d: "Frijoles molidos, carne y queso",             p: 3800 },
    { id: "burger",     emoji: "🍔", n: "Hamburguesa de la casa", d: "Carne, queso, natilla y papas",               p: 4200 },
    { id: "gallos",     emoji: "🫓", n: "Gallos (3)",             d: "Picadillo de papa, salchichón o queso",       p: 2700 },
    { id: "empanada",   emoji: "🥟", n: "Empanada de queso",      d: "De maíz, recién frita",                       p: 1200 },
    { id: "cas",        emoji: "🥤", n: "Fresco de cas",          d: "Natural, 500 ml",                             p: 1000 },
    { id: "horchata",   emoji: "🥛", n: "Horchata",               d: "Natural, 500 ml",                             p: 1200 },
  ],

  // Pegue aquí la configuración de Firebase (ver README). Con null funciona en MODO PRUEBA.
  firebase: null,
};
