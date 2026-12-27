// ============ ÚNICO ARCHIVO QUE HAY QUE EDITAR ============
window.CFG = {
  nombre: "Todo a 1500",
  lema: "Comida rápida tica: todo el menú a ₡1500",

  // WhatsApp del negocio: 506 + 8 dígitos, sin espacios. Ejemplo: "50688887777"
  whatsapp: "50664430804",
  // Número de SINPE Móvil. Ejemplo: "8888-7777"
  sinpe: "6443-0804",

  // Punto APROXIMADO de Santa Gertrudis Sur. Se corrige desde el panel de cocina.
  cocina: { lat: 10.0500, lng: -84.3050 },
  radioKm: 5,

  // Cómo llegar. "buscarEnMapa" es lo que se busca en Waze y Google Maps.
  direccion: "Referencia: iglesia de Santa Gertrudis Sur, Grecia, Alajuela.",
  buscarEnMapa: "Iglesia de Santa Gertrudis Sur, Grecia, Costa Rica",

  // Todo vale lo mismo. Porciones e ingredientes de EJEMPLO: cámbielos por los reales.
  // Para usar una foto real: súbala a la carpeta fotos y cambie el nombre en "img".
  menu: [
    { id: "chifrijo",   emoji: "🥣", n: "Mini chifrijo",              d: "Arroz, frijoles, chicharrón y pico de gallo", p: 1500,
      img: "fotos/chifrijo.svg", ing: "Arroz, frijoles rojos, chicharrón de cerdo, pico de gallo (tomate, cebolla, culantro, limón) y aguacate." },
    { id: "Con repollo, salsa rosada y mostaza",      emoji: "🌮", n: "Taco tico",        d: "Con repollo, salsa rosada y mostaza",         p: 1500,
      img: "fotos/tacos.svg", ing: "Tortilla de maíz frita, carne, repollo, salsa rosada (mayonesa y salsa de tomate) y mostaza." },
    { id: "salchipapa", emoji: "🍟", n: "Salchipapa pequeña",            d: "Papas fritas, salchicha y salsas",            p: 1500,
      img: "fotos/salchipapa.svg", ing: "Papas fritas, salchicha, salsa rosada y salsa de tomate." },
    { id: "Con frijoles molidos y queso",  emoji: "🍌", n: "Patacones (3)",     d: "Con frijoles molidos y queso",             p: 1500,
      img: "fotos/patacones.svg", ing: "Plátano verde frito, frijoles molidos y queso." },
    { id: "Carne, queso y natilla",     emoji: "🍔", n: "Mini hamburguesa", d: "Carne, queso y natilla",               p: 1500,
      img: "fotos/burger.svg", ing: "Pan con ajonjolí, carne de res, queso, lechuga, tomate y natilla." },
    { id: "gallos",     emoji: "🫓", n: "Gallos (2)",             d: "Picadillo de papa, salchichón o queso",       p: 1500,
      img: "fotos/gallos.svg", ing: "Tortilla de maíz con picadillo de papa, salchichón o queso, y culantro." },
    { id: "empanada",   emoji: "🥟", n: "Empanada de queso",      d: "De maíz, recién frita",                       p: 1500,
      img: "fotos/empanada.svg", ing: "Masa de maíz y queso, frita en aceite." },
    { id: "Natural, 350 ml",        emoji: "🥤", n: "Fresco de cas",          d: "Natural, 350 ml",                             p: 1500,
      img: "fotos/cas.svg", ing: "Cas, agua, azúcar y hielo." },
    { id: "Natural, 350 ml",   emoji: "🥛", n: "Horchata",               d: "Natural, 350 ml",                             p: 1500,
      img: "fotos/horchata.svg", ing: "Arroz, leche, canela, azúcar y hielo." },
  ],

  // Pegue aquí la configuración de Firebase (ver README). Con null funciona en MODO PRUEBA.
  firebase: null,
};
