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

  // Cómo llegar. "buscarEnMapa" es lo que se busca en Waze y Google Maps.
  direccion: "Referencia: iglesia de Santa Gertrudis Sur, Grecia, Alajuela.",
  buscarEnMapa: "Iglesia de Santa Gertrudis Sur, Grecia, Costa Rica",

  // Precios e ingredientes de EJEMPLO: cámbielos por los reales.
  // Para usar una foto real: súbala a la carpeta fotos y cambie el nombre en "img".
  menu: [
    { id: "chifrijo",   emoji: "🥣", n: "Chifrijo",              d: "Arroz, frijoles, chicharrón y pico de gallo", p: 3500,
      img: "fotos/chifrijo.svg", ing: "Arroz, frijoles rojos, chicharrón de cerdo, pico de gallo (tomate, cebolla, culantro, limón) y aguacate." },
    { id: "tacos",      emoji: "🌮", n: "Tacos ticos (2)",        d: "Con repollo, salsa rosada y mostaza",         p: 2500,
      img: "fotos/tacos.svg", ing: "Tortilla de maíz frita, carne, repollo, salsa rosada (mayonesa y salsa de tomate) y mostaza." },
    { id: "salchipapa", emoji: "🍟", n: "Salchipapas",            d: "Papas fritas, salchicha y salsas",            p: 2800,
      img: "fotos/salchipapa.svg", ing: "Papas fritas, salchicha, salsa rosada y salsa de tomate." },
    { id: "patacones",  emoji: "🍌", n: "Patacones con todo",     d: "Frijoles molidos, carne y queso",             p: 3800,
      img: "fotos/patacones.svg", ing: "Plátano verde frito, frijoles molidos, carne mechada y queso." },
    { id: "burger",     emoji: "🍔", n: "Hamburguesa de la casa", d: "Carne, queso, natilla y papas",               p: 4200,
      img: "fotos/burger.svg", ing: "Pan con ajonjolí, carne de res, queso, lechuga, tomate, natilla y papas fritas." },
    { id: "gallos",     emoji: "🫓", n: "Gallos (3)",             d: "Picadillo de papa, salchichón o queso",       p: 2700,
      img: "fotos/gallos.svg", ing: "Tortilla de maíz con picadillo de papa, salchichón o queso, y culantro." },
    { id: "empanada",   emoji: "🥟", n: "Empanada de queso",      d: "De maíz, recién frita",                       p: 1200,
      img: "fotos/empanada.svg", ing: "Masa de maíz y queso, frita en aceite." },
    { id: "cas",        emoji: "🥤", n: "Fresco de cas",          d: "Natural, 500 ml",                             p: 1000,
      img: "fotos/cas.svg", ing: "Cas, agua, azúcar y hielo." },
    { id: "horchata",   emoji: "🥛", n: "Horchata",               d: "Natural, 500 ml",                             p: 1200,
      img: "fotos/horchata.svg", ing: "Arroz, leche, canela, azúcar y hielo." },
  ],

  // Pegue aquí la configuración de Firebase (ver README). Con null funciona en MODO PRUEBA.
  firebase: null,
};
