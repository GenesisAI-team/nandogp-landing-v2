import {
  h1Paths,
  publishedCommercialPaths,
  type SitePath,
} from "../config/sitePaths.ts";

function withoutTrailingSlash(path: string) {
  return path.replace(/\/$/, "");
}

function exactPath(path: string) {
  return `^${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`;
}

export function staticRoutes(
  paths: readonly SitePath[] = [...h1Paths, ...publishedCommercialPaths],
) {
  return [
    {
      src: "^/sitemap\\.xml$",
      status: 308,
      headers: { Location: "/sitemap-index.xml" },
    },
    ...paths.flatMap((path) => {
      const stem = withoutTrailingSlash(path);
      const file = path === "/" ? "/index.html" : stem + ".html";
      const variants =
        path === "/" ? [file] : [file, path.endsWith("/") ? stem : path + "/"];

      return [
        ...variants.map((variant) => ({
          src: exactPath(variant),
          status: 308,
          headers: { Location: path },
        })),
        { src: exactPath(path), dest: file },
      ];
    }),
  ];
}

export function validateBuiltPaths(
  paths: readonly SitePath[],
  pages: readonly { pathname: string }[],
) {
  const built = pages
    .map(({ pathname }) =>
      withoutTrailingSlash("/" + pathname.replace(/^\//, "")),
    )
    .filter((path) => path !== "/404")
    .sort();
  const configured = paths.map(withoutTrailingSlash).sort();

  if (built.join(",") !== configured.join(",")) {
    throw new Error(
      `Published paths must match the Astro build. Configured: ${paths.join(", ")}. Built: ${built.join(", ")}.`,
    );
  }
}
