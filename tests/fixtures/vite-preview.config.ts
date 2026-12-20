import { defineConfig } from "vite";
import {
  h1Paths,
  publishedCommercialPaths,
} from "../../src/config/sitePaths.ts";
import { staticRoutes } from "../../src/infrastructure/static-routing.ts";

const routes = staticRoutes([...h1Paths, ...publishedCommercialPaths]).map(
  (route) => ({
    ...route,
    pattern: new RegExp(route.src),
  }),
);

export default defineConfig({
  appType: "mpa",
  build: { outDir: ".astro-route-fixtures" },
  plugins: [
    {
      name: "vercel-route-smoke",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url ?? "/", "http://localhost");
          const route = routes.find(({ pattern }) =>
            pattern.test(url.pathname),
          );
          if (route && "headers" in route) {
            res.writeHead(route.status, {
              Location: route.headers.Location + url.search,
            });
            res.end();
            return;
          }
          if (route && "dest" in route) req.url = route.dest + url.search;
          next();
        });
      },
    },
  ],
});
