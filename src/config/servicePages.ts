import type { ServicePage } from "./pageContracts";

export const publishedServices: readonly ServicePage[] = [
  {
    path: "/servicios/portes-y-pequenas-mudanzas/",
    title: "Portes y pequeñas mudanzas en Pamplona",
    seo: {
      title: "Portes y pequeñas mudanzas en Pamplona · NandoGP",
      description:
        "Pide presupuesto para llevar un mueble, un electrodoméstico o unas cajas en Pamplona. Indica las medidas y los puntos de recogida y entrega.",
    },
    summary:
      "Para mover un sofá, un electrodoméstico o unas cajas entre dos direcciones.",
    intro:
      "Un porte encaja cuando tienes pocos bultos. Si vas a recoger un sofá de segunda mano o a llevar varias cajas a otra vivienda, dinos qué hay que mover y cómo se accede a cada dirección.",
    quoteItems: [
      "Anota el número de bultos y las medidas de las piezas de mayor tamaño.",
      "Indica los puntos de recogida y entrega y si hay escaleras o ascensor.",
      "Dinos cuándo te gustaría hacer el porte y si necesitas ayuda para cargar o descargar.",
    ],
    image: {
      src: "/Carrousel-Nando-5.webp",
      alt: "Operario transportando cajas con una carretilla",
      width: 2048,
      height: 2048,
    },
  },
  {
    path: "/servicios/mudanzas-particulares/",
    title: "Mudanzas de pisos y casas para particulares en Pamplona",
    seo: {
      title: "Mudanzas de pisos y casas en Pamplona · NandoGP",
      description:
        "Solicita presupuesto para trasladar tu piso o casa en Pamplona. Cuéntanos qué muebles y cajas llevas y cómo se accede a las dos viviendas.",
    },
    summary:
      "Para cambiar de vivienda y trasladar los muebles, cajas y enseres de varias estancias.",
    intro:
      "Si te mudas de piso o casa, empieza por separar lo que se queda de lo que va a la nueva vivienda. Un inventario por habitaciones ayuda a distinguir los muebles grandes de las cajas y los objetos delicados.",
    quoteItems: [
      "Indica qué estancias vas a vaciar, qué muebles te llevas y cuántas cajas calculas.",
      "Cuéntanos cómo son las entradas y los rellanos de ambas viviendas. Si hay ascensor, indica sus medidas.",
      "Señala los muebles que habría que desmontar y si quieres consultar ayuda con el embalaje o el montaje.",
    ],
    image: {
      src: "/Carrousel-Nando-2.webp",
      alt: "Operarios preparando cajas en el interior de una vivienda",
      width: 1024,
      height: 1024,
    },
  },
  {
    path: "/servicios/mudanzas-nacionales/",
    title: "Mudanzas nacionales desde Pamplona",
    seo: {
      title: "Mudanzas nacionales desde Pamplona · NandoGP",
      description:
        "Consulta tu mudanza desde Pamplona indicando el destino, el volumen, los accesos y las fechas que te encajan. Pide un presupuesto para tu trayecto.",
    },
    summary:
      "Para organizar una mudanza con salida de Pamplona y consultar tu destino.",
    intro:
      "Si tu mudanza sale de Pamplona, indícanos el municipio de destino. Los datos de recogida y entrega permiten valorar tu trayecto antes de acordar cómo organizarlo.",
    quoteItems: [
      "Indica el punto de recogida en Pamplona y el código postal de entrega.",
      "Enumera las piezas grandes, el número aproximado de cajas y las dificultades de acceso en cada extremo.",
      "Si entregas o recibes llaves en una fecha concreta, coméntalo al pedir presupuesto e indica si tienes margen para elegir día.",
    ],
    image: {
      src: "/Carrousel-Nando-1.webp",
      alt: "Operarios junto a la zona de carga de un camión NandoGP",
      width: 1024,
      height: 1024,
    },
  },
];
