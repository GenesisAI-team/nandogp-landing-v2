# NandoGP V2

Trabaja exclusivamente en `GenesisAI-team/nandogp-landing-v2`. En la migración abre una rama temporal por issue desde `origin/develop` y una PR con base explícita `develop`. Obtén y verifica esa referencia mediante el fetch explícito del README. El responsable aprueba y ejecuta la integración. `main` corresponde a producción.

H1 publica la Home y las cuatro páginas legales vigentes. H2 posee las fichas de los ocho servicios y el hub nacional. H3 posee localidades y H4 posee rutas; H4 enlaza el hub de H2. H5 completa las tres páginas de GEN-77 y enlaza el inventario aprobado de 44 páginas comerciales y cuatro legales. Antes de crear una URL o cambiar textos de búsqueda comprueba su fase y la matriz aprobada en GEN-72. Conserva las imágenes originales y los contactos. El catálogo excluye guardamuebles y contenidos editoriales fuera de la matriz.

Registra cada ruta comercial aprobada junto con la página que prerenderiza y usa su mismo `path` en los enlaces y en `SiteLayout`. Consulta «Rutas canónicas y sitemap» del README.

Usa Astro SSG, TypeScript strict y React para islas interactivas. El contenido y enlaces principales están en HTML desde el build. Mantén las integraciones de navegador detrás de sus puertos cuando corresponda. Sustituye integraciones externas por simulaciones en tests. Antes de enviar datos reales o subir source maps se requiere autorización específica del responsable.

Usa las versiones fijadas de Node, Corepack y pnpm del README. Escribe primero el test que falla por la causa prevista para lógica nueva o bugs, aplica el cambio y revisa la suite verde. Ejecuta `pnpm install --frozen-lockfile` y `pnpm verify`. Documenta resultados, alcance real, SHA de base y head, y pendientes en la PR. Consulta el README para los umbrales e informes.
