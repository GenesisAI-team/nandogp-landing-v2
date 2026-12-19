import type { ServicePage } from "./pageContracts";

export const smallMovesPath = "/servicios/portes-y-pequenas-mudanzas/";
export const homeMovesPath = "/servicios/mudanzas-particulares/";
export const nationalHubPath = "/servicios/mudanzas-nacionales/";

export const publishedServices: readonly ServicePage[] = [
  {
    path: smallMovesPath,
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
    path: homeMovesPath,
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
    path: nationalHubPath,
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
  {
    path: "/servicios/mudanzas-especiales/",
    title: "Mudanzas especiales en Pamplona",
    seo: {
      title: "Mudanzas especiales en Pamplona · NandoGP",
      description:
        "¿Necesitas trasladar una pieza pesada o voluminosa en Pamplona? Envíanos sus medidas y fotos del acceso para valorar cómo moverla.",
    },
    summary:
      "Traslado de instrumentos, piezas voluminosas y objetos delicados.",
    intro:
      "¿Hay que sacar un piano por un acceso complicado o llevar una máquina a otro local? En NandoGP estudiamos el recorrido completo de la pieza, desde su ubicación actual hasta el punto donde quieres colocarla. También trasladamos instrumentos, armarios de gran tamaño, sofás voluminosos y objetos delicados.",
    detail:
      "Con las medidas, el peso aproximado y unas imágenes de ambos accesos podemos valorar la maniobra. Si hace falta, visitamos el lugar antes de presupuestar. Elegimos protecciones, herramientas, operarios y vehículos según las dimensiones de la carga y el espacio disponible. La viabilidad de cada traslado se confirma tras esa valoración.",
    whatsappLabel: "Enviar fotos y medidas de la pieza",
  },
  {
    path: "/servicios/mudanzas-oficinas-empresas/",
    title: "Mudanzas de oficinas y empresas en Pamplona",
    seo: {
      title: "Mudanzas de oficinas y empresas en Pamplona · NandoGP",
      description:
        "Planifica el cambio de oficina en Pamplona. Indica puestos, mobiliario y horarios de acceso para valorar la organización del traslado por fases.",
    },
    summary: "Organización del traslado de mobiliario y material entre sedes.",
    intro:
      "Si cambias de oficina o repartes los puestos entre varias sedes, acordamos contigo qué debe salir primero y cuándo puede entrar el equipo. Podemos coordinar la mudanza fuera de la jornada habitual o en fin de semana, según disponibilidad.",
    detail:
      "Embalamos archivos, ordenadores, periféricos y material de trabajo. Desmontamos el mobiliario y volvemos a montarlo en la ubicación acordada. Para la desconexión y puesta en marcha informática, coordina la intervención con tu responsable técnico. El presupuesto tiene en cuenta puestos, volumen, plantas, sedes y horarios. Si necesitas dividir el traslado en fases, indícanos las prioridades para estudiar el calendario.",
    whatsappLabel: "Solicitar un plan de traslado para mi empresa",
  },
  {
    path: "/servicios/elevamuebles/",
    title: "Elevamuebles y montamuebles en Pamplona",
    seo: {
      title: "Elevamuebles y montamuebles en Pamplona · NandoGP",
      description:
        "¿El mueble no cabe por la escalera? Consulta el uso de elevamuebles en Pamplona con fotos de la fachada, la altura y las medidas de la pieza.",
    },
    summary: "Valoración de la subida o bajada de muebles por fachada.",
    intro:
      "Cuando el sofá no gira en el descansillo o un electrodoméstico no entra en el ascensor, valoramos la subida o bajada por fachada. Puedes contratar el elevamuebles para una sola pieza o incorporarlo a tu mudanza. También estudiamos el acceso de armarios y módulos de cocina.",
    detail:
      "Envíanos fotos de la fachada y del hueco de entrada, la planta y las medidas del objeto. Comprobamos la altura, el peso y el espacio para situar el vehículo. Según el caso, revisamos el acceso en persona y seleccionamos la plataforma, los anclajes y las protecciones. Si la operación requiere ocupar la calle, te indicamos qué permisos conviene comprobar antes de fijar la fecha.",
    whatsappLabel: "Consultar si cabe el elevamuebles",
  },
  {
    path: "/servicios/embalaje-y-montaje/",
    title: "Embalaje, desmontaje y montaje de muebles en Pamplona",
    seo: {
      title: "Embalaje y montaje de muebles en Pamplona · NandoGP",
      description:
        "Elige qué muebles hay que desmontar, proteger y volver a montar en tu mudanza en Pamplona. Pide una valoración según las piezas y materiales.",
    },
    summary: "Embalaje y preparación de muebles con o sin mudanza completa.",
    intro:
      "Puedes encargarnos la preparación de tus cosas aunque ya tengas resuelto el transporte. Elige si necesitas embalar el contenido de la vivienda, desmontar los muebles, montarlos en destino o combinar estas tareas con la mudanza completa.",
    detail:
      "Identificamos las cajas por contenido y habitación. Para la vajilla, los libros, la ropa y los objetos frágiles elegimos cajas reforzadas, mantas, cantoneras o plástico de burbujas según la pieza. Incluimos los materiales necesarios en el presupuesto. Indícanos qué camas, mesas, estanterías o armarios requieren montaje y envíanos una foto si tienen un sistema especial.",
    whatsappLabel: "Pedir precio de embalaje o montaje",
  },
  {
    path: "/servicios/vaciado-pisos-locales/",
    title: "Vaciado de pisos y locales en Pamplona",
    seo: {
      title: "Vaciado de pisos y locales en Pamplona · NandoGP",
      description:
        "Para vaciar un piso o local en Pamplona, indica qué objetos se retiran y cuáles se quedan. Envía fotos y datos del acceso para pedir presupuesto.",
    },
    summary: "Retirada de muebles y enseres según lo que quieras conservar.",
    intro:
      "Para entregar las llaves, preparar una reforma o despejar un local, acordamos contigo qué muebles y enseres se retiran y cuáles quieres conservar. Atendemos desde un trastero pequeño hasta viviendas, garajes y locales completos. Si tienes una fecha límite, avísanos al pedir la valoración.",
    detail:
      "Estimamos el volumen y los accesos mediante fotos o una visita. Con la selección acordada podemos organizar la retirada sin que tengas que permanecer allí toda la jornada. Separamos lo aprovechable para donación o reciclaje cuando sea viable, gestionamos el resto como residuo según su tipo y hacemos una limpieza básica del espacio.",
    whatsappLabel: "Enviar fotos del espacio que quiero vaciar",
  },
];
