import type { LocalityPage } from "./pageContracts";

export const localityIndex = {
  path: "/mudanzas/",
  title: "Mudanzas en la comarca de Pamplona",
  seo: {
    title: "Mudanzas en la comarca de Pamplona · Zonas de NandoGP",
    description:
      "Busca tu localidad en la comarca de Pamplona, consulta los servicios disponibles y cuéntanos dónde empieza y termina tu mudanza.",
  },
} as const;

export const publishedLocalities: readonly LocalityPage[] = [
  {
    path: "/mudanzas/burlada/",
    locality: "Burlada",
    title: "Mudanzas en Burlada",
    seo: {
      title: "Mudanzas en Burlada · NandoGP",
      description:
        "¿Te mudas entre Burlada y Pamplona? Indica las plantas de ambos edificios y si hay ascensor para valorar la carga y la entrega de tus muebles.",
    },
    preparation: {
      heading: "Comprueba la carga en ambos portales",
      detail:
        "Aunque la recogida y la entrega estén cerca, se preparan por separado. Anota la planta de cada vivienda y si el ascensor admite la pieza más grande. ¿En alguno de los dos portales queda un tramo de escaleras incluso usando el ascensor?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/portes-y-pequenas-mudanzas/",
    ],
  },
  {
    path: "/mudanzas/baranain/",
    locality: "Barañáin",
    title: "Mudanzas en Barañáin",
    seo: {
      title: "Mudanzas en Barañáin · NandoGP",
      description:
        "Para tu mudanza en Barañáin, cuéntanos qué muebles caben en el ascensor y cuáles requieren desmontaje. Pide presupuesto con las medidas de las piezas.",
    },
    preparation: {
      heading: "Mide el mueble y la cabina",
      detail:
        "Para un sofá largo o un armario, toma las medidas de la pieza montada, de la puerta del ascensor y del fondo de la cabina. ¿Hay algún mueble que quieras desmontar y volver a montar al llegar?",
    },
    services: [
      "/servicios/embalaje-y-montaje/",
      "/servicios/mudanzas-particulares/",
    ],
  },
  {
    path: "/mudanzas/zizur/",
    locality: "Zizur",
    title: "Mudanzas en Zizur",
    seo: {
      title: "Mudanzas en Zizur · NandoGP",
      description:
        "¿Preparas una mudanza en Zizur? Indica la localidad exacta, el tipo de vivienda y las direcciones de recogida y entrega para consultar disponibilidad.",
    },
    preparation: {
      heading: "Identifica los dos puntos del traslado",
      detail:
        "Al pedir presupuesto en Zizur, facilita por privado la localidad exacta y las direcciones de recogida y entrega. ¿La recogida y la entrega son en un piso, una casa o un local, y se accede directamente desde la calle?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/portes-y-pequenas-mudanzas/",
    ],
  },
  {
    path: "/mudanzas/sarriguren/",
    locality: "Sarriguren",
    title: "Mudanzas en Sarriguren",
    seo: {
      title: "Mudanzas en Sarriguren · NandoGP",
      description:
        "Coordina tu mudanza en Sarriguren con la entrega de llaves. Comparte las fechas de salida y entrada y consulta qué opciones encajan con tu traslado.",
    },
    preparation: {
      heading: "Coordina la entrega de llaves",
      detail:
        "Anota cuándo tienes que dejar la vivienda de salida y cuándo podrás entrar en la nueva. ¿Hay una franja confirmada en la que tengas acceso a las dos viviendas o alguna fecha sigue por cerrar?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/embalaje-y-montaje/",
    ],
  },
  {
    path: "/mudanzas/mutilva/",
    locality: "Mutilva",
    title: "Mudanzas en Mutilva",
    seo: {
      title: "Mudanzas en Mutilva · NandoGP",
      description:
        "Si te mudas en Mutilva, indica si hay que recoger muebles en la vivienda, el garaje o el trastero. Pide una valoración conjunta del traslado.",
    },
    preparation: {
      heading: "Separa el inventario por espacios",
      detail:
        "Haz un listado para la vivienda y otro para las piezas que recojas en garaje o trastero. Marca las que salen por un acceso distinto. ¿Se puede trasladar todo hasta el mismo punto de carga o hay que usar salidas diferentes?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/portes-y-pequenas-mudanzas/",
    ],
  },
  {
    path: "/mudanzas/ansoain/",
    locality: "Ansoáin",
    title: "Mudanzas en Ansoáin",
    seo: {
      title: "Mudanzas en Ansoáin · NandoGP",
      description:
        "¿Unos pocos muebles o toda la vivienda? Para tu mudanza en Ansoáin, envía un inventario breve y consulta qué servicio se ajusta al volumen.",
    },
    preparation: {
      heading: "Distingue las piezas sueltas del resto",
      detail:
        "Para un porte, enumera las piezas y apunta las dimensiones de la mayor. Si estás preparando la vivienda completa, añade una estimación de cajas por habitación. ¿Quieres trasladar solo los muebles grandes o también las cajas y los electrodomésticos?",
    },
    services: [
      "/servicios/portes-y-pequenas-mudanzas/",
      "/servicios/mudanzas-particulares/",
    ],
  },
  {
    path: "/mudanzas/berriozar/",
    locality: "Berriozar",
    title: "Mudanzas en Berriozar",
    seo: {
      title: "Mudanzas en Berriozar · NandoGP",
      description:
        "Consulta tu mudanza en Berriozar con fotos de los muebles grandes. Las medidas de puertas y escaleras ayudan a valorar cómo sacarlos y entregarlos.",
    },
    preparation: {
      heading: "Revisa el giro más estrecho",
      detail:
        "Además de fotografiar el mueble, mide la abertura de la puerta y el rellano por donde tendría que girar. ¿Hay un cambio de dirección entre la puerta y la escalera en el que una pieza larga pueda quedar atravesada?",
    },
    services: [
      "/servicios/mudanzas-especiales/",
      "/servicios/embalaje-y-montaje/",
    ],
  },
  {
    path: "/mudanzas/villava/",
    locality: "Villava",
    title: "Mudanzas en Villava",
    seo: {
      title: "Mudanzas en Villava · NandoGP",
      description:
        "Organiza una mudanza en Villava. Indica dónde se puede acercar el vehículo al portal y qué distancia hay que recorrer con los muebles para valorar la carga.",
    },
    preparation: {
      heading: "Describe el recorrido desde el portal",
      detail:
        "Calcula la distancia aproximada entre la entrada y el lugar más cercano donde podría situarse el vehículo. ¿En ese recorrido hay escalones, una rampa o un tramo por el que haya que llevar las piezas a mano?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/portes-y-pequenas-mudanzas/",
    ],
  },
  {
    path: "/mudanzas/noain/",
    locality: "Noáin",
    title: "Mudanzas en Noáin",
    seo: {
      title: "Mudanzas en Noáin · NandoGP",
      description:
        "Para trasladar una oficina o vivienda en Noáin, indica el horario de acceso y el mobiliario que hay que desmontar. Consulta disponibilidad con NandoGP.",
    },
    preparation: {
      heading: "Indica quién facilita el acceso y a qué hora",
      detail:
        "Si trasladas una oficina, separa las mesas, archivadores y demás mobiliario que requiera desmontaje. Para oficina o vivienda, ¿hay una persona encargada de abrir el acceso y un horario confirmado en cada dirección?",
    },
    services: [
      "/servicios/mudanzas-oficinas-empresas/",
      "/servicios/embalaje-y-montaje/",
    ],
  },
  {
    path: "/mudanzas/huarte/",
    locality: "Huarte",
    title: "Mudanzas en Huarte",
    seo: {
      title: "Mudanzas en Huarte · NandoGP",
      description:
        "¿Cambias de casa en Huarte? Dinos qué llevarás ya embalado y qué objetos necesitan protección para ajustar los servicios incluidos en tu presupuesto.",
    },
    preparation: {
      heading: "Marca lo que necesita protección",
      detail:
        "Distingue las cajas que ya has cerrado de los artículos que faltan por proteger. Para cristal, vajilla o pantallas, indica de qué pieza se trata y su tamaño. ¿Qué objetos quieres que se embalen antes de la carga?",
    },
    services: [
      "/servicios/embalaje-y-montaje/",
      "/servicios/mudanzas-particulares/",
    ],
  },
  {
    path: "/mudanzas/beriain/",
    locality: "Beriáin",
    title: "Mudanzas en Beriáin",
    seo: {
      title: "Mudanzas en Beriáin · NandoGP",
      description:
        "Prepara tu mudanza en Beriáin con una lista de cajas, electrodomésticos y muebles. Indica el destino y solicita una valoración del espacio necesario.",
    },
    preparation: {
      heading: "Calcula el volumen por tipos de bulto",
      detail:
        "Cuenta las cajas por tamaño y separa en el listado los electrodomésticos y muebles que viajarán enteros. ¿Queda algún bulto grande por medir o alguna pieza que se pueda transportar por partes?",
    },
    services: [
      "/servicios/mudanzas-particulares/",
      "/servicios/portes-y-pequenas-mudanzas/",
    ],
  },
  {
    path: "/mudanzas/orcoyen/",
    locality: "Orcoyen",
    title: "Mudanzas en Orcoyen",
    seo: {
      title: "Mudanzas en Orcoyen · NandoGP",
      description:
        "Consulta el traslado de tu vivienda en Orcoyen. Si hay varias plantas, detalla dónde están los muebles y qué piezas necesitan desmontaje.",
    },
    preparation: {
      heading: "Organiza la recogida por plantas",
      detail:
        "Asigna a cada pieza su planta de salida y señala qué muebles quieres volver a montar al destino. ¿Hay alguna pieza en una planta superior o inferior que solo se pueda sacar por una escalera interior?",
    },
    services: [
      "/servicios/embalaje-y-montaje/",
      "/servicios/mudanzas-particulares/",
    ],
  },
  {
    path: "/mudanzas/artica/",
    locality: "Ártica",
    title: "Mudanzas en Ártica",
    seo: {
      title: "Mudanzas en Ártica · NandoGP",
      description:
        "¿Tienes muebles que no caben por la escalera en Ártica? Envía fotos del acceso y consulta las opciones para completar la mudanza.",
    },
    preparation: {
      heading: "Consulta una alternativa a la escalera",
      detail:
        "Si una pieza no pasa por el interior, prepara fotos del recorrido y de cualquier abertura exterior que quieras consultar. ¿Puedes indicar la planta, el ancho de esa abertura y cómo es el espacio que queda debajo?",
    },
    services: ["/servicios/elevamuebles/", "/servicios/mudanzas-especiales/"],
  },
  {
    path: "/mudanzas/gorraiz/",
    locality: "Gorraiz",
    title: "Mudanzas en Gorraiz",
    seo: {
      title: "Mudanzas en Gorraiz · NandoGP",
      description:
        "Si te mudas en Gorraiz, incluye en el inventario los muebles de terraza o jardín que quieras llevar. Consulta cómo protegerlos durante el traslado.",
    },
    preparation: {
      heading: "Incluye las piezas de exterior",
      detail:
        "Añade al inventario las mesas, sillas o jardineras que quieras llevar y separa los cojines y las piezas desmontables. ¿Hay elementos frágiles o voluminosos que necesiten protección o una valoración por separado?",
    },
    services: [
      "/servicios/embalaje-y-montaje/",
      "/servicios/mudanzas-especiales/",
    ],
  },
  {
    path: "/mudanzas/esquiroz/",
    locality: "Esquíroz",
    title: "Mudanzas en Esquíroz",
    seo: {
      title: "Mudanzas en Esquíroz · NandoGP",
      description:
        "Para tu mudanza en Esquíroz, especifica el punto de recogida, el acceso del vehículo y la dirección de entrega. Pide presupuesto según el recorrido.",
    },
    preparation: {
      heading: "Precisa la entrada de recogida",
      detail:
        "Si la dirección tiene varios accesos, indica cuál lleva al punto de recogida y comparte la dirección de entrega por privado. ¿Hay un portón o un giro estrecho cuyo ancho puedas comprobar antes de pedir presupuesto?",
    },
    services: [
      "/servicios/portes-y-pequenas-mudanzas/",
      "/servicios/mudanzas-particulares/",
    ],
  },
];
