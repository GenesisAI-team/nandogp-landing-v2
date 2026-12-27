# NANDO-GP — Mudanzas y Transportes

## ¿Quiénes somos?

NANDO-GP es una empresa familiar de mudanzas y transportes con cobertura en toda España, nacida del compromiso por ofrecer traslados seguros, ágiles y sin estrés. Nuestro equipo, liderado por profesionales con años de experiencia en el sector logístico, entiende que cada mudanza es distinta: por eso trabajamos con tarifas cerradas y transparentes, trato cercano y una metodología de trabajo que protege cada enser desde el primer embalaje hasta la entrega final.

### Lo que hacemos

- Mudanzas de hogar, oficinas y locales comerciales
- Transporte de muebles, electrodomésticos y carga voluminosa
- Montaje y desmontaje experto de mobiliario
- Vaciado de pisos, trasteros y garajes
- Portes express en 24h con flota homologada

### Cobertura

Operamos en toda España peninsular, con base logística en **Burlada (Navarra)**. Ofrecemos servicio tanto a particulares como a empresas que necesiten soluciones de transporte personalizadas.

### Contacto

- Web: [transportesnandogp.com](https://www.transportesnandogp.com)
- Teléfono: 605 47 49 30
- WhatsApp: 605 47 49 30
- Email: nandogp.info@gmail.com

---

## Base Astro de GEN-73

La web se compila a HTML estático con Astro, TypeScript strict y Tailwind CSS 4. El layout compartido sirve contenido, SEO y enlaces desde la primera respuesta. Hero y navegación móvil se hidratan al cargar. Servicios y FAQ se hidratan al entrar en el viewport. Las cuatro islas usan React y Motion. Las secciones de transición, reseñas y contacto se renderizan en el servidor y usan un script común de animación al entrar en vista. Teléfono y WhatsApp usan enlaces nativos.

- `src/pages/` publica Home, los cuatro documentos legales y el documento de error 404. `src/layouts/SiteLayout.astro` comparte cabecera, pie, SEO y scripts de navegador.
- `src/components/` contiene la presentación. `src/presentation/` monta las islas y aísla sus fallos. `src/config/` conserva datos y SEO. `pageContracts.ts` reserva las formas de datos para servicio, localidad y ruta nacional.
- `src/application/` define el puerto y política de observabilidad. `src/infrastructure/` adapta Rollbar. Las piezas estáticas y los contratos de contenido carecen de reglas de dominio ejecutables separadas.
- H1 dispone de una sola Home `/` y cuatro legales `/aviso-legal`, `/privacidad`, `/terminos` y `/cookies`. Los enlaces comerciales apuntan a las secciones `#inicio`, `#servicios`, `#opiniones`, `#faq` y `#contacto`. En las legales, las secciones enlazan a Home. Las 8 fichas de servicios pertenecen a H2, que también posee el hub nacional. Las localidades y rutas nacionales son de H3 y H4, respectivamente. Los contratos reservan las plantillas de datos y el formato de URL de la matriz. Al incorporarlas, verifica la normalización de esas rutas sin cambiar los cuatro canónicos legales.
- Las salidas de contacto son `tel:+34605474930`, `https://wa.me/34605474930` y `mailto:nandogp.info@gmail.com`. Se conservan los enlaces de la ficha/reseñas, recursos de imagen y condiciones legales.

## Rutas canónicas y sitemap

[GEN-112](https://linear.app/genesisnavarra/issue/GEN-112) aplica la [matriz v1 de GEN-72](https://linear.app/genesisnavarra/issue/GEN-72). Home conserva `/`, las cuatro legales conservan su forma sin barra y las rutas comerciales aprobadas llevan barra final. Al prerenderizar una ruta comercial, registra su `path` de la matriz en `publishedCommercialPaths` y reutiliza ese valor para sus enlaces y en `SiteLayout`. El layout deriva el canonical y Open Graph del mismo valor que usa Astro para el sitemap y Vercel para las reglas HTTP. El build comprueba que el registro coincide con las páginas generadas y deja el 404 fuera del sitemap.

Astro genera HTML estático en `dist`. `vercel.ts` genera reglas exactas para cada página registrada: canonical 200, variante de barra y URL con extensión HTML 308. Las solicitudes de páginas no publicadas quedan a cargo de la resolución estática y devuelven 404. `/sitemap.xml` redirige a `/sitemap-index.xml`. El build con `VERCEL_ENV=preview` añade `noindex` al HTML con el canonical en el dominio aprobado.

H2 añade `/servicios/` y las ocho fichas de la matriz. `src/config/servicePages.ts` alimenta el índice, `getStaticPaths`, los enlaces entre fichas y el registro comercial. La llamada y WhatsApp usan los canales existentes y GEN-77 dirige el enlace de presupuesto a `/contacto/`.

H4 conecta el hub existente `/servicios/mudanzas-nacionales/` con las 15 fichas estáticas de [GEN-72](https://linear.app/genesisnavarra/issue/GEN-72). `src/config/nationalRoutePages.ts` alimenta el hub, `getStaticPaths` y el registro comercial. Cada ficha enlaza de vuelta al hub y reutiliza los canales de presupuesto existentes. Donostia aparece en la ficha canónica de San Sebastián.

Génesis confirmó la cobertura de los 15 trayectos desde Pamplona el 17/12/2026 en [GEN-76](https://linear.app/genesisnavarra/issue/GEN-76). Las indicaciones de las fichas son preguntas de preparación para concretar cada recogida y entrega. Los datos operativos de cada encargo se confirman al presupuestarlo. Playwright comprueba el HTML inicial y los enlaces en escritorio y móvil, y Lighthouse incluye el hub y las fichas.

`pnpm test:e2e` prueba las cinco páginas de H1 con el preview nativo de Astro. También compila fixtures en `.astro-route-fixtures` y comprueba 200/308/404 con las mismas reglas que genera la configuración de Vercel, servidas en loopback. El Preview automático de Vercel requiere una comprobación autenticada aparte.

## Cobertura local de GEN-75

`src/config/localityPages.ts` contiene el índice `/mudanzas/` y las fichas con el contrato `LocalityPage`. La Home enlaza al índice. Cada ficha vuelve al índice y enlaza los servicios pertinentes y los canales oficiales. La [matriz GEN-72](https://linear.app/genesisnavarra/issue/GEN-72) fija H1, título SEO, descripción y URL. Lighthouse incluye el índice y las 15 fichas.

Génesis confirmó que NandoGP presta servicio en cada localidad de la tabla el 17/12/2026. En esa misma confirmación acordó usar únicamente «Zizur», con la URL `/mudanzas/zizur/`. Las fichas piden detalles comprobables del traslado. Para las quince queda pendiente documentar un dato logístico propio con fuente y fecha y, en fase visual, registrar cualquier foto local autorizada con su permiso, procedencia y alt. [Confirmación de cobertura en GEN-75](https://linear.app/genesisnavarra/issue/GEN-75)

| Localidad con cobertura confirmada | Dato que se solicita para valorar el traslado |
| ---------------------------------- | --------------------------------------------- |
| Burlada                            | Comprueba la carga en ambos portales          |
| Barañáin                           | Mide el mueble y la cabina                    |
| Zizur                              | Identifica los dos puntos del traslado        |
| Sarriguren                         | Coordina la entrega de llaves                 |
| Mutilva                            | Separa el inventario por espacios             |
| Ansoáin                            | Distingue las piezas sueltas del resto        |
| Berriozar                          | Revisa el giro más estrecho                   |
| Villava                            | Describe el recorrido desde el portal         |
| Noáin                              | Indica quién facilita el acceso y a qué hora  |
| Huarte                             | Marca lo que necesita protección              |
| Beriáin                            | Calcula el volumen por tipos de bulto         |
| Orcoyen                            | Organiza la recogida por plantas              |
| Ártica                             | Consulta una alternativa a la escalera        |
| Gorraiz                            | Incluye las piezas de exterior                |
| Esquíroz                           | Precisa la entrada de recogida                |

## Navegación y presupuesto de GEN-77

La [matriz GEN-72](https://linear.app/genesisnavarra/issue/GEN-72) fija los metadatos de `/mudanzas-economicas/`, `/sobre-nosotros/` y `/contacto/`. Las tres páginas usan `InformationLayout` y el registro canónico compartido. Portes y Home enlazan a la página económica y su CTA abre contacto. El menú enlaza los índices y las páginas de empresa y contacto. El pie enlaza los quince destinos nacionales. Los enlaces y las migas de pan se renderizan en HTML.

La identidad familiar procede del README. La descripción del equipo y los vehículos se apoya en el carrusel de Home y la ficha de mudanzas especiales. Las fichas de particulares y portes y los términos existentes respaldan los factores de coste y las prestaciones acordadas en el presupuesto. No se publican datos de base, miembros del equipo, cifras de flota o antigüedad en las páginas nuevas. Contacto usa los canales documentados y los atributos que escucha la integración de GEN-59. La sección de contacto heredada de Home y la página nueva presentan enlaces de contacto, sin formulario de envío.

La suite de Playwright contrasta el sitemap con las 48 URLs aprobadas, recorre los enlaces HTML desde Home y comprueba sus destinos y fragmentos. También comprueba el menú móvil y de escritorio y simula el envío de una conversión por clic de teléfono o WhatsApp. El preview local de reglas canónicas sirve las páginas reales, incluidas las tres de GEN-77.

## Identidad visual y assets de GEN-163

El [contrato visual](docs/identidad-visual-y-assets.md) documenta la auditoría de recursos, los 65 originales pendientes y la sustitución por ID. El [manifiesto tipado](src/config/visualAssetManifest.ts) registra las posiciones, reutilizaciones y perfiles de entrega para Content Factory.

GEN-165 comprueba los archivos y perfiles por ID con `pnpm assets:report`,
parte de `pnpm verify`. `pnpm assets:launch` exige además completar la entrega
y su aprobación. El [flujo de entrega y sustitución](docs/identidad-visual-y-assets.md#comprobación-de-entregas-en-gen-165)
describe la validación por tandas y la revisión del lanzamiento.

## Entorno y verificaciones

Versiones fijadas para desarrollo y CI: Node **22.24.0** (`.node-version`), Corepack **0.36.0** y pnpm **10.34.10** (`packageManager`). Astro 7 requiere al menos Node 22.23.4. Usa un gestor de Node para activar 22.24.0 y prepara Corepack antes de instalar el proyecto.

```sh
npm install --global corepack@0.36.0
corepack enable
node --version
corepack --version
pnpm --version
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm verify
```

En el entorno Codex Cloud de GEN-73, los ejecutables ya disponibles de Node 22.24.0 y pnpm 10.34.10 están en `/workspace/.nando-tools/node_modules/.bin`. Anteponer ese directorio al `PATH` evita usar las versiones del fallback. Para una instalación offline, usar el mismo store de pnpm que la instalación original. Si Chromium está instalado en el sistema, fijar `PLAYWRIGHT_CHROMIUM_EXECUTABLE` y `CHROME_PATH` a su ruta para Playwright y Lighthouse, respectivamente. Los tests usan servidores temporales en loopback y bloquean solicitudes de medición externas.

| Comando                                  | Verificación                                                                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm format`, `pnpm lint`, `pnpm check` | Prettier, ESLint, Astro Check con TypeScript strict                                                                                        |
| `pnpm test`, `pnpm test:coverage`        | Vitest y Testing Library, cobertura V8 en `coverage/`                                                                                      |
| `pnpm test:mutation`                     | StrykerJS por responsabilidad, HTML/JSON en `reports/mutation/`                                                                            |
| `pnpm build`, `pnpm test:e2e`            | Astro SSG, HTML y enlaces sin JS, 404, viewport e interacciones, captura de conversiones simuladas. Playwright adjunta capturas al informe |
| `pnpm test:lighthouse`                   | Lighthouse CI local. Tres mediciones por URL y mediana para los umbrales. Informe en `reports/lighthouse/`                                 |

Pre-commit ejecuta unitarios. Pre-push ejecuta `pnpm verify`. GitHub Actions lo repite para PR hacia `develop` y pushes sobre `develop`. Los umbrales funcionales son 100% V8 y 90% Stryker en aplicación y 80% V8 en lógica comprobable de infraestructura y presentación. El adaptador de Rollbar y el envío de Ads también tienen umbral Stryker de 80%. Las interacciones heredadas de las islas se validan por comportamiento en Playwright. Los datos, contratos y marcado estáticos carecen de mínimo de cobertura. Los informes indican alcance y pruebas ejecutadas, sin omitidas en la suite.

## Medición y fallos

Las variables públicas de Google Ads y GTM de GEN-59 conservan los nombres de `.env.example`. El layout carga una etiqueta GTM si tiene ID. La compilación de producción conserva el requisito de GTM y los dos identificadores de conversión. Un solo listener de clic mide los enlaces de contacto etiquetados, con un `send_to` por canal. Las pruebas usan etiquetas ficticias, sustituyen GTM con una respuesta local e impiden la navegación externa al medir.

Rollbar se carga una vez y solo al activar `PUBLIC_ROLLBAR_ENABLED=true` y configurar las otras tres variables `PUBLIC_ROLLBAR_*`. Usar `development`, `preview` o `production` según el entorno, un token limitado `post_client_item` del proyecto dedicado y el SHA del commit como `PUBLIC_ROLLBAR_CODE_VERSION`. El navegador registra códigos de fallo estructurados, omite mensajes arbitrarios y elimina solicitudes, rutas, contexto personal y telemetría. Los fallos de render de islas tienen un enlace alternativo de teléfono.

Antes de un evento real, el responsable debe confirmar el proyecto `nandogp-landing-v2`, las condiciones de privacidad, tratamiento, residencia y el token de navegador. Los tokens privados para una eventual carga de mapas se guardan únicamente como secretos de entorno de CI/Vercel. En una compilación autorizada, generar los mapas ocultos con `vite.build.sourcemap: "hidden"`, guardarlos como artefactos privados y retirarlos del directorio público antes de publicar. La versión registrada para los mapas deberá coincidir con el SHA exacto del bundle desplegado. H1 desactiva la publicación de mapas, usa mensajes controlados sin pilas de error y deja pendiente acordar un filtrado seguro de frames antes de validar simbolización. La validación real de Rollbar en Preview y las pruebas sobre un dispositivo físico requieren una intervención posterior.

## Ramas de migración

Crear una rama temporal por issue desde `origin/develop` actualizado y abrir la PR con destino explícito `develop`. El refspec del checkout puede limitarse a `main`; por eso se obtiene `develop` por nombre completo.

```sh
git fetch origin refs/heads/develop:refs/remotes/origin/develop
git ls-remote origin refs/heads/develop
git switch --no-track -c feat/GEN-73-astro-migration origin/develop
git rev-parse HEAD origin/develop
```

`main` es la rama de producción. La integración final corresponde a H6 con autorización del responsable. En cada PR anotar issue, SHA de base y head, informes y validaciones pendientes.
