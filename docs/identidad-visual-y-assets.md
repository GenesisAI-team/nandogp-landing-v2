# Identidad visual y contrato de assets de NandoGP

[GEN-163](https://linear.app/genesisnavarra/issue/GEN-163) define el traspaso entre Ultimate Coding y Content Factory. El [manifiesto tipado](../src/config/visualAssetManifest.ts) es la fuente de IDs, posiciones, reutilizaciones, perfiles técnicos y mediciones. La [matriz GEN-72](https://linear.app/genesisnavarra/issue/GEN-72) y los catálogos de `src/config/` fijan las rutas. El alcance es el de [GEN-55](https://linear.app/genesisnavarra/issue/GEN-55) con las páginas y enlaces de [GEN-77](https://linear.app/genesisnavarra/issue/GEN-77) ya integrados.

## Identidad y recursos comprobados

- **Marca.** La referencia vigente del sitio es el rótulo tipográfico de [Header.tsx](../src/components/Header.tsx), «NANDO» en blanco y «-GP» en cobre claro, con «Mudanzas Profesionales» en escritorio amplio. Los vehículos muestran su propia rotulación oscura sobre carrocería blanca. Conservar ambas referencias. El checkout no contiene un archivo de logo maestro ni constancia de aprobación de otro original gráfico. El propietario debe confirmar el arte de rotulación que CNT pueda reproducir.
- **Color.** [index.css](../src/index.css) registra negro chocolate `#0a0604`, espresso `#15100b`, cobre mate `#a86b3c`, bronce `#c9803b`, cobre claro `#d99860` y crema `#ede0d0`. La referencia fotográfica combina carrocería blanca, cartón, ropa oscura y tonos cálidos. Conservar los blancos y los tonos de piel naturales.
- **Vehículos, luz y encuadre.** `Furgoneta-Prod1–5` muestra recortes de furgones y camiones caja blancos rotulados. `Carrousel-Nando-1` muestra una zona de carga exterior iluminada de día. `Carrousel-Nando-2/3/5` muestra operaciones en interiores con luz suave o lateral y `Carrousel-Nando-4` muestra cajas en la zona de carga. Usar luz natural o suave, contraste moderado y encuadres con espacio para el recorte. Priorizar una acción legible, anatomía y herramientas realistas, carga protegida y maniobras revisadas por el responsable operativo. Las imágenes actuales no acreditan el inventario real de flota ni la capacidad de un equipo.
- **Personas y autenticidad.** En el carrusel y los recortes aparecen prendas oscuras y algún marcaje visible. El repositorio no acredita un uniforme oficial, quién aparece ni si las escenas son documentales. No inventar uniformes, rotulaciones, equipamiento, sedes, encargos o testimonios. Identificar las recreaciones como ilustrativas en el contexto visible y evitar caras, matrículas, direcciones y etiquetas identificables sin permiso.
- **Auditoría.** Se inspeccionaron los 18 WebP versionados en `public/` y se midieron dimensiones intrínsecas y peso exacto en bytes. El manifiesto registra su uso actual y conserva los nombres, rutas y bytes. Incluye escenas, recortes de vehículos y transiciones, fondo e iconos. Son archivos web existentes, de procedencia inmediata conocida (checkout). Sus masters, autores, licencias y permisos de ampliación de uso no constan. La revisión excluye las fotos de perfiles externas, que conservan el uso actual y quedan fuera del encargo.

En las fichas de portes, particulares y el hub nacional se conservan respectivamente `Carrousel-Nando-5.webp`, `Carrousel-Nando-2.webp` y `Carrousel-Nando-1.webp` como imágenes existentes. Cada una tiene una posición propia, independiente del hero y detalle nuevos. La imagen social y los usos actuales de Home se mantienen. El carrusel nacional se puede valorar como apoyo de operación para una ficha de destino si se confirma el permiso de reutilización, aporta contexto y no se presenta como fotografía del trayecto o destino. En el manifiesto figura como reutilización condicionada.

## Inventario y posiciones

| IDs                                    | Originales | Posición principal y reutilizaciones                                                                                                                                                         |
| -------------------------------------- | ---------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `S01–S08`, sufijos `-hero` y `-detail` |         16 | Dos originales distintos por ficha de servicio. Las ocho tarjetas de `/servicios/` referencian su ID hero y aplican el perfil de tarjeta.                                                    |
| `L01–L15`, sufijos `-hero` y `-card`   |         30 | Una vista para la ficha y una toma distinta de un segundo lugar para su tarjeta en `/mudanzas/`.                                                                                             |
| `N01–N15`                              |         15 | Un hero geográfico por ficha `/mudanzas-nacionales/pamplona-{destino}/`. El hub `/servicios/mudanzas-nacionales/` cuenta entre los ocho servicios y tiene sus IDs `S03-hero` y `S03-detail`. |
| `E01–E02`                              |          2 | Volumen de carga e inventario en `/mudanzas-economicas/`.                                                                                                                                    |
| `F01–F02`                              |          2 | Equipo real y vehículo o equipamiento real en `/sobre-nosotros/`. Ambos IDs se pueden reutilizar en `/contacto/`, que no tiene original exclusivo.                                           |
| Total                                  |     **65** | **65 posiciones principales y 10 reutilizaciones previstas de originales nuevos.**                                                                                                           |

El `slug` es el último segmento de `canonicalPath` y determina la entidad de una tarjeta. `primary.path` indica dónde se presenta la pieza. En las tarjetas locales este valor es el índice y `canonicalPath` es la ficha de la localidad. Una posición se identifica por página, ranura y, para tarjetas, por la ficha enlazada. Las reutilizaciones de servicio y de empresa apuntan al ID exacto y son independientes de `primary`. Derivados WebP y recortes conservan el ID del master.

Las **44 rutas comerciales** comprenden Home, dos índices, ocho servicios, quince localidades, quince destinos nacionales y las tres páginas de GEN-77. Las **cuatro legales** conservan sus canónicos sin barra final. Los campos de ruta del manifiesto son rutas absolutas desde raíz, con la barra de la matriz. [`sitePaths.ts`](../src/config/sitePaths.ts) aporta el origen para el canonical completo. Zizur conserva un único nombre y ruta genéricos. Donostia corresponde a `/mudanzas-nacionales/pamplona-san-sebastian/`. No se añaden rutas, destinos inversos, guardamuebles ni secciones editoriales.

## Entrega posterior por ID

1. **Master y variantes.** Entregar un master por ID, en el original de captura o en un contenedor de calidad equivalente, sin interpolar para alcanzar dimensiones. Mantener el ID al comienzo de `fileStem` y usar los nombres exactos del manifiesto, con mayúsculas y minúsculas tal como figuran. Master: `{fileStem}-master.{ext}`. Exportación WebP: `{fileStem}-{perfil}-{ancho}w.webp`. El sufijo de perfil distingue recortes reutilizados cuando cambie la proporción. Dos tamaños del mismo perfil y varios recortes siguen contando como un solo original. Los perfiles declaran dimensiones en píxeles y presupuestos por archivo en bytes. CNT registra las dimensiones y los bytes reales al entregar. Las plantillas comprobarán que el ratio y los presupuestos encajan en el espacio disponible.
2. **Punto focal y recorte.** Entregar un punto focal normalizado `[x, y]` entre 0 y 1 con origen arriba a la izquierda. Los valores centrados actuales son objetivos de composición. Usar los ratios de escritorio y móvil del perfil, comprobando que siga visible el sujeto y que no se corten la acción, el lugar reconocible o el rótulo relevante. Mantener las proporciones. Si falla el encuadre, proponer un recorte revisado del mismo master o seleccionar otra toma para el mismo ID antes de aprobar.
3. **Entrega editorial.** Adjuntar autor y origen (enlace estable o referencia de captura), lugar y evidencia cuando sea geográfica, licencia o permiso de uso comercial, atribución exigida, permisos de personas y material de marca cuando correspondan, clasificación real/ilustrativa y referencia de aprobación humana. Indicar el fichero master y los WebP producidos por ID. En `F01/F02` se exigen fotos auténticas de la empresa con permiso. Si falta evidencia, el ID queda pendiente.
4. **Alt.** `altDraft` describe la intención del encuadre. Revisar la imagen efectiva y el contexto de cada posición antes de fijar el alt. Una tarjeta con enlace y nombre visible puede usar alt vacío cuando la imagen solo repite ese nombre. Un placeholder decorativo usa alt vacío y evita afirmar que existe una foto o que muestra un lugar real.

### Estado y representación temporal

| Estado de entrega | Representación                                                                                       | Condición                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `pendiente`       | Imagen actual conservada donde ya exista, o espacio temporal decorativo sin URL de fichero ficticia. | Faltan material o validaciones. Los 65 IDs parten de este estado por omisión y usan `pendingDelivery`.                               |
| `aprobado`        | Se mantiene la representación temporal hasta integrar.                                               | Master y variantes identificados, dimensiones y peso medidos, recorte, origen, derechos, autenticidad, alt y aprobación registrados. |
| `integrado`       | Asset aprobado servido en las posiciones de su ID y verificado en cada uso.                          | Los archivos reales están incorporados y se han comprobado las posiciones y sus variantes.                                           |

Cambiar la entrega de un ID mantiene su slug, ruta y posiciones. Los consumidores resuelven la misma referencia si el original aparece en más de una página. El contrato permite preparar [GEN-164](https://linear.app/genesisnavarra/issue/GEN-164) y [GEN-165](https://linear.app/genesisnavarra/issue/GEN-165) con placeholders. La integración final en [GEN-166](https://linear.app/genesisnavarra/issue/GEN-166) requiere la entrega aprobada de [CNT-3](https://linear.app/genesisnavarra/issue/CNT-3), o una excepción expresa documentada para el lanzamiento. GEN-163 no incorpora plantillas, pipeline ni fotos nuevas.

### Validaciones pendientes de Content Factory

- **Geografía.** Confirmar dos lugares distintos por localidad y uno por destino con fuentes fiables, sin precisar submunicipios para Zizur. Una imagen geográfica identifica un lugar, sin atribuir a NandoGP una sede ni un trabajo en él. Validar fidelidad arquitectónica y marcar recreaciones o montajes como ilustrativos.
- **Identidad, operación y derechos.** Confirmar vehículos, rotulación, ropa, medios y maniobras con NandoGP. Registrar titularidad, permisos, requisitos de atribución y consentimiento de las personas. Las referencias de terceros requieren derechos verificados. El material de MEP queda excluido como fuente de imágenes.
- **Calidad y accesibilidad.** Comprobar unicidad de la toma, archivo legible, tamaño, peso, encuadre en móvil y escritorio y alt según la foto definitiva. Revisar con la persona responsable una muestra piloto antes de completar el lote. Mantener como pendientes los IDs afectados por cualquier bloqueo.

## Uso de los slots en Astro

[GEN-164](https://linear.app/genesisnavarra/issue/GEN-164) usa el manifiesto para
resolver cada posición a partir de la URL, el nombre de la ranura y, para
tarjetas o reutilizaciones, la ficha de origen. El slot lee las exportaciones
de un ID `integrado` que estén declaradas y presentes en
`public/visual-assets/`. Los nombres de exportación y perfiles no cambian.
Un archivo suelto en esa carpeta no se publica como imagen de un slot.
Cuando se incorpora una exportación, el próximo build actualiza todos sus usos
sin editar las páginas. El texto alternativo procede de la entrega aprobada.
Las tarjetas conservan el nombre visible de su enlace y llevan alt vacío.

El recorte es 16:9 en escritorio y 4:3 en móvil para el hero, y 4:3 para
tarjetas y detalles. El hero usa el punto focal del mismo perfil en ambos
tamaños y la tarjeta obtiene las variantes del perfil `card` del mismo ID.
La prueba sintética de `S03-hero` confirmó que esa composición admite ambos
recortes del hero. GEN-165 puede definir otro perfil de exportación si una
foto definitiva requiere dirección de arte distinta en móvil.

En `pnpm dev`, en Vercel Preview y en un build local con
`NANDOGP_VISUAL_PREVIEW=1 pnpm build`, los huecos pendientes muestran un fondo
decorativo con la misma caja que la imagen. Se puede revisar ese build con
`pnpm preview`. Los builds normales y Vercel Production omiten los huecos
pendientes y conservan todo el contenido y los enlaces. Las tres fotos
heredadas mantienen su posición junto al contenido de las fichas. Para la
preparación de trayectos se comparte `S03-detail` cuando esté integrado. La
reutilización condicionada de `Carrousel-Nando-1.webp` en los destinos sigue
sujeta a permiso.

## Comprobación de entregas en GEN-165

1. Coloca el master sin modificar en `visual-masters/{fileStem}-master.{ext}`.
   El validador admite JPEG, PNG, TIFF y WebP de una sola imagen. Los masters
   quedan fuera del directorio público. Coloca las exportaciones WebP en
   `public/visual-assets/{fileStem}-{perfil}-{ancho}w.webp`. Usa un recorte
   aprobado por perfil y solo los tamaños de `imageProfiles`.
2. Registra `delivery` en la fila del mismo ID, con dimensiones y bytes reales
   del master y de cada exportación, origen, autor, derechos, procedencia
   geográfica en localidades y destinos, clasificación, punto focal, alt y
   referencia de aprobación. El estado `aprobado` permite comprobar archivos
   antes de servirlos. Pasa el ID a `integrado` cuando se apruebe renderizar
   los perfiles disponibles. Una entrega parcial puede tener un hero
   integrado y su tarjeta pendiente. Para sustituir un archivo conserva su
   ID y nombre y actualiza sus medidas, recorte, texto y aprobación si cambian.
3. Ejecuta `pnpm assets:report` para comprobar una tanda. El informe indica
   cuántas posiciones se renderizan, cuántas tienen todos sus tamaños y qué
   falta por ID, URL y ranura. Sale con código 1 ante errores técnicos, como
   pares ID/ruta inválidos, ficheros huérfanos o duplicados por contenido exacto,
   tipos o dimensiones incorrectos y peso fuera de los límites. Los
   pendientes editoriales y las exportaciones aún ausentes se informan sin
   bloquear `pnpm verify` ni el build ordinario.
4. Ejecuta `NANDOGP_VISUAL_PREVIEW=1 pnpm build` y `pnpm preview` para revisar
   el recorte, las etiquetas ilustrativas, textos y enlaces en móvil y
   escritorio. Se renderizan únicamente las exportaciones válidas del perfil
   registrado para cada posición. Astro compone `srcset` con los WebP ya
   optimizados y aprobados. Servir esos archivos directamente conserva el
   recorte y la calidad acordados y evita volver a comprimirlos, interpolar
   originales o multiplicar variantes en el build. El hero real carga con
   prioridad y los detalles y tarjetas usan carga diferida. Las fotos
   existentes y la imagen social conservan su uso.
5. Antes de autorizar un lanzamiento, ejecuta `pnpm assets:launch`. Exige los
   masters, tamaños, derechos, alts y aprobaciones de las 75 posiciones. La
   revisión humana confirma que los permisos y textos corresponden a cada
   imagen y que el recorte es válido. Con una entrega incompleta de
   `S03-hero`, el informe contiene `S03-hero | /servicios/ | card | export missing`.
   Incorporar las exportaciones de tarjeta resuelve esa posición sin editar
   la plantilla. La reutilización condicionada de la foto heredada en rutas
   nacionales requiere permiso antes de comenzar a usarla.
