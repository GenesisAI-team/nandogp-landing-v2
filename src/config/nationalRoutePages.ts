import type { NationalRoutePage } from "./pageContracts";

type RouteDetails = Pick<
  NationalRoutePage,
  "path" | "destination" | "preparation"
> & {
  description: string;
};

function fromPamplona({
  path,
  destination,
  description,
  preparation,
}: RouteDetails): NationalRoutePage {
  const origin = "Pamplona";
  const title = `Mudanzas de ${origin} a ${destination}`;

  return {
    path,
    origin,
    destination,
    title,
    seo: { title: `${title} · NandoGP`, description },
    preparation,
  };
}

// Coverage confirmed by Génesis on 17/12/2026 (GEN-76).
// Preparation prompts ask for details of each move, which are still to be confirmed.
export const publishedNationalRoutes: readonly NationalRoutePage[] = [
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-madrid/",
    destination: "Madrid",
    description:
      "Planifica tu mudanza de Pamplona a Madrid. Indica la calle de destino y las condiciones de descarga para valorar el acceso y pedir presupuesto.",
    preparation: {
      heading: "Acceso y descarga en la calle de entrega",
      detail:
        "Indica la dirección de entrega y dónde podría parar el vehículo para descargar. Si el portal queda lejos de la calzada, señala si hay escalones o un tramo peatonal. ¿Puedes confirmar si hay acceso directo desde la calle hasta el portal?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-barcelona/",
    destination: "Barcelona",
    description:
      "¿Te mudas de Pamplona a Barcelona? Consulta cómo coordinar los horarios de entrega y qué comprobar si necesitas reservar espacio para la descarga.",
    preparation: {
      heading: "Franja de entrega y espacio para descargar",
      detail:
        "Dinos cuándo puede recibirte la persona que abre el portal. Si ya sabes que la parada necesita reserva o está sujeta a un horario, pásanos esa información antes de acordar la entrega. ¿Hay alguna franja en la que puedas recibir los muebles y abrir el acceso?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-valencia/",
    destination: "Valencia",
    description:
      "Para trasladar tu vivienda de Pamplona a Valencia, comparte el inventario y la fecha de entrada al nuevo piso. Consulta opciones de entrega y presupuesto.",
    preparation: {
      heading: "Inventario y entrada al nuevo piso",
      detail:
        "Haz el inventario por estancias y marca los muebles que necesitas al entrar, como camas o mesas de trabajo. Indica también en qué fecha tendrás acceso al piso. ¿Qué piezas conviene dejar accesibles al descargar para poder usarlas primero?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-sevilla/",
    destination: "Sevilla",
    description:
      "Organiza tu mudanza de Pamplona a Sevilla. Cuéntanos cuándo puedes dejar la vivienda y quién recibirá los muebles para coordinar ambas fechas.",
    preparation: {
      heading: "Salida de la vivienda y recepción en destino",
      detail:
        "Anota cuándo entregas las llaves en Pamplona y quién estará en la vivienda de Sevilla. Si tu hora de salida es fija, señala qué margen hay para mover la recogida. ¿Quién puede abrir el portal y confirmar dónde dejar cada mueble si tú aún no has llegado?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-zaragoza/",
    destination: "Zaragoza",
    description:
      "¿Llevas unas cajas o un piso completo de Pamplona a Zaragoza? Consulta qué tipo de traslado encaja con tu carga y solicita una valoración.",
    preparation: {
      heading: "Volumen de la carga",
      detail:
        "Separa las cajas de los muebles y electrodomésticos grandes, y especifica si se vacía la vivienda o se llevan solo algunos enseres. ¿Cuántos bultos calculas y cuánto mide la pieza más voluminosa?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-malaga/",
    destination: "Málaga",
    description:
      "Prepara tu mudanza de Pamplona a Málaga. Identifica los objetos frágiles y el mobiliario que necesita protección para incluir el embalaje en la valoración.",
    preparation: {
      heading: "Objetos frágiles y protección",
      detail:
        "Identifica por separado el cristal, la cerámica y los muebles con superficies delicadas. Marca qué piezas llevarás ya protegidas y para cuáles quieres consultar ayuda con el embalaje. ¿Hay alguna pieza que deba permanecer en una posición concreta durante el traslado?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-bilbao/",
    destination: "Bilbao",
    description:
      "Para tu mudanza de Pamplona a Bilbao, comparte fotos de los accesos de ambos edificios. Consulta si conviene desmontar las piezas más grandes.",
    preparation: {
      heading: "Medidas del recorrido interior",
      detail:
        "Si te preocupa el paso de un mueble, comparte fotos del portal, el rellano y los giros de escalera de ambos edificios. Indica las medidas del punto más estrecho y del mueble. ¿Tiene patas, puertas u otras piezas que se puedan retirar antes de moverlo?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-san-sebastian/",
    destination: "San Sebastián",
    description:
      "¿Te trasladas de Pamplona a San Sebastián? Indica el barrio de Donostia, el acceso al portal y la planta de entrega para solicitar presupuesto.",
    preparation: {
      heading: "Portal y planta de entrega en Donostia",
      detail:
        "Para preparar la descarga en San Sebastián, indica el barrio de Donostia, la planta y si hay ascensor. Si el portal tiene una entrada alternativa, describe cómo llegar a ella. ¿Qué acceso hay que usar para llevar los muebles desde la calle hasta la vivienda?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
    destination: "Vitoria-Gasteiz",
    description:
      "Consulta tu mudanza de Pamplona a Vitoria-Gasteiz. Indica si necesitas el montaje de muebles al llegar y qué piezas quieres dejar instaladas.",
    preparation: {
      heading: "Montaje al llegar",
      detail:
        "Distingue los muebles que solo hay que dejar en una habitación de los que te interesa montar al llegar. Si conservas las instrucciones o has guardado herrajes y tornillos, mantenlos junto al mueble correspondiente. ¿Qué piezas quieres consultar para desmontaje o montaje en el presupuesto?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-logrono/",
    destination: "Logroño",
    description:
      "Para llevar muebles de Pamplona a Logroño, envía las medidas de las piezas y el número de cajas. Solicita presupuesto para tu mudanza o porte.",
    preparation: {
      heading: "Medidas de muebles sueltos y cajas",
      detail:
        "Si llevas pocas piezas, mide cada mueble en su posición de transporte y anota el número de cajas aparte. Indica si los bultos están repartidos entre distintas plantas en la recogida. ¿Hay algún objeto que por su peso o tamaño necesite una maniobra especial para sacarlo?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-valladolid/",
    destination: "Valladolid",
    description:
      "¿Tu mudanza de Pamplona a Valladolid depende de una entrega de llaves? Indica las fechas posibles y consulta cómo coordinar la recogida.",
    preparation: {
      heading: "Entrega de llaves y fechas posibles",
      detail:
        "Si alguna fecha depende de la entrega de llaves, indica qué día está confirmado y cuáles son todavía orientativos. Añade el margen con el que puedes dejar la vivienda de origen. ¿Qué fechas podemos valorar si cambia el día en que recibes las llaves?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-murcia/",
    destination: "Murcia",
    description:
      "Al pedir tu mudanza de Pamplona a Murcia, indica el municipio y el código postal de entrega para concretar el recorrido y valorar el traslado.",
    preparation: {
      heading: "Municipio, código postal y punto de acceso",
      detail:
        "Escribe el municipio y el código postal exactos de entrega, sobre todo si la dirección que compartes incluye una pedanía, urbanización o bloque. Si la puerta para descargar difiere de la entrada postal, señala ambas. ¿Desde qué entrada se llega a la vivienda con los muebles?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-alicante/",
    destination: "Alicante",
    description:
      "Planifica el traslado de Pamplona a Alicante. Cuéntanos si la descarga se hace a pie de calle o en una vivienda y qué acceso hay hasta la puerta.",
    preparation: {
      heading: "Descarga a pie de calle o dentro de la vivienda",
      detail:
        "Aclara si necesitas que los muebles se dejen en una entrada a nivel de calle o que suban a una planta. Cuenta los escalones entre el portal y el ascensor si los hay. ¿Cuál es el último tramo que hay que recorrer desde el vehículo hasta la habitación de entrega?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-burgos/",
    destination: "Burgos",
    description:
      "Para tu mudanza de Pamplona a Burgos, indica qué muebles viajarán desmontados y cuántas cajas llevarás. Consulta el espacio que puede requerir la carga.",
    preparation: {
      heading: "Piezas desmontadas y espacio de carga",
      detail:
        "Cuenta los paneles y piezas largas como parte del inventario y reúne los herrajes en bolsas identificadas. Si una mesa o un armario viaja desmontado, mide su pieza más larga. ¿Cuántas cajas calculas además de las piezas desmontadas?",
    },
  }),
  fromPamplona({
    path: "/mudanzas-nacionales/pamplona-santander/",
    destination: "Santander",
    description:
      "Coordina tu mudanza de Pamplona a Santander con la persona que recibe los muebles. Consulta horarios de entrega y pide presupuesto según el volumen.",
    preparation: {
      heading: "Recepción y entrega por habitaciones",
      detail:
        "Acuerda con la persona que recibe los muebles qué habitaciones deben quedar accesibles para la descarga. Puedes numerar las cajas y preparar una lista breve para que sepa dónde va cada grupo. ¿Quién puede recibir la mudanza y con qué margen de horario cuenta?",
    },
  }),
];
