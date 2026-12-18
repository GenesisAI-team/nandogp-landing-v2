import type { SitePath } from "../../src/config/sitePaths";

export const localityMatrix = [
  {
    path: "/mudanzas/",
    heading: "Mudanzas en la comarca de Pamplona",
    title: "Mudanzas en la comarca de Pamplona · Zonas de NandoGP",
    description:
      "Busca tu localidad en la comarca de Pamplona, consulta los servicios disponibles y cuéntanos dónde empieza y termina tu mudanza.",
  },
  {
    path: "/mudanzas/burlada/",
    heading: "Mudanzas en Burlada",
    title: "Mudanzas en Burlada · NandoGP",
    description:
      "¿Te mudas entre Burlada y Pamplona? Indica las plantas de ambos edificios y si hay ascensor para valorar la carga y la entrega de tus muebles.",
  },
  {
    path: "/mudanzas/baranain/",
    heading: "Mudanzas en Barañáin",
    title: "Mudanzas en Barañáin · NandoGP",
    description:
      "Para tu mudanza en Barañáin, cuéntanos qué muebles caben en el ascensor y cuáles requieren desmontaje. Pide presupuesto con las medidas de las piezas.",
  },
  {
    path: "/mudanzas/zizur/",
    heading: "Mudanzas en Zizur",
    title: "Mudanzas en Zizur · NandoGP",
    description:
      "¿Preparas una mudanza en Zizur? Indica la localidad exacta, el tipo de vivienda y las direcciones de recogida y entrega para consultar disponibilidad.",
  },
  {
    path: "/mudanzas/sarriguren/",
    heading: "Mudanzas en Sarriguren",
    title: "Mudanzas en Sarriguren · NandoGP",
    description:
      "Coordina tu mudanza en Sarriguren con la entrega de llaves. Comparte las fechas de salida y entrada y consulta qué opciones encajan con tu traslado.",
  },
  {
    path: "/mudanzas/mutilva/",
    heading: "Mudanzas en Mutilva",
    title: "Mudanzas en Mutilva · NandoGP",
    description:
      "Si te mudas en Mutilva, indica si hay que recoger muebles en la vivienda, el garaje o el trastero. Pide una valoración conjunta del traslado.",
  },
  {
    path: "/mudanzas/ansoain/",
    heading: "Mudanzas en Ansoáin",
    title: "Mudanzas en Ansoáin · NandoGP",
    description:
      "¿Unos pocos muebles o toda la vivienda? Para tu mudanza en Ansoáin, envía un inventario breve y consulta qué servicio se ajusta al volumen.",
  },
  {
    path: "/mudanzas/berriozar/",
    heading: "Mudanzas en Berriozar",
    title: "Mudanzas en Berriozar · NandoGP",
    description:
      "Consulta tu mudanza en Berriozar con fotos de los muebles grandes. Las medidas de puertas y escaleras ayudan a valorar cómo sacarlos y entregarlos.",
  },
  {
    path: "/mudanzas/villava/",
    heading: "Mudanzas en Villava",
    title: "Mudanzas en Villava · NandoGP",
    description:
      "Organiza una mudanza en Villava. Indica dónde se puede acercar el vehículo al portal y qué distancia hay que recorrer con los muebles para valorar la carga.",
  },
  {
    path: "/mudanzas/noain/",
    heading: "Mudanzas en Noáin",
    title: "Mudanzas en Noáin · NandoGP",
    description:
      "Para trasladar una oficina o vivienda en Noáin, indica el horario de acceso y el mobiliario que hay que desmontar. Consulta disponibilidad con NandoGP.",
  },
  {
    path: "/mudanzas/huarte/",
    heading: "Mudanzas en Huarte",
    title: "Mudanzas en Huarte · NandoGP",
    description:
      "¿Cambias de casa en Huarte? Dinos qué llevarás ya embalado y qué objetos necesitan protección para ajustar los servicios incluidos en tu presupuesto.",
  },
  {
    path: "/mudanzas/beriain/",
    heading: "Mudanzas en Beriáin",
    title: "Mudanzas en Beriáin · NandoGP",
    description:
      "Prepara tu mudanza en Beriáin con una lista de cajas, electrodomésticos y muebles. Indica el destino y solicita una valoración del espacio necesario.",
  },
  {
    path: "/mudanzas/orcoyen/",
    heading: "Mudanzas en Orcoyen",
    title: "Mudanzas en Orcoyen · NandoGP",
    description:
      "Consulta el traslado de tu vivienda en Orcoyen. Si hay varias plantas, detalla dónde están los muebles y qué piezas necesitan desmontaje.",
  },
  {
    path: "/mudanzas/artica/",
    heading: "Mudanzas en Ártica",
    title: "Mudanzas en Ártica · NandoGP",
    description:
      "¿Tienes muebles que no caben por la escalera en Ártica? Envía fotos del acceso y consulta las opciones para completar la mudanza.",
  },
  {
    path: "/mudanzas/gorraiz/",
    heading: "Mudanzas en Gorraiz",
    title: "Mudanzas en Gorraiz · NandoGP",
    description:
      "Si te mudas en Gorraiz, incluye en el inventario los muebles de terraza o jardín que quieras llevar. Consulta cómo protegerlos durante el traslado.",
  },
  {
    path: "/mudanzas/esquiroz/",
    heading: "Mudanzas en Esquíroz",
    title: "Mudanzas en Esquíroz · NandoGP",
    description:
      "Para tu mudanza en Esquíroz, especifica el punto de recogida, el acceso del vehículo y la dirección de entrega. Pide presupuesto según el recorrido.",
  },
] as const satisfies readonly {
  path: SitePath;
  heading: string;
  title: string;
  description: string;
}[];
