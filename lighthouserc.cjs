const {
  localityIndex,
  publishedLocalities,
} = require("./src/config/localityPages.ts");
const {
  publishedNationalRoutes,
} = require("./src/config/nationalRoutePages.ts");
const { publishedServices } = require("./src/config/servicePages.ts");

const {
  aboutPath,
  contactPath,
  economicMovesPath,
  serviceIndexPath,
} = require("./src/config/sitePaths.ts");

module.exports = {
  ci: {
    collect: {
      startServerCommand:
        "pnpm preview --host 127.0.0.1 --port 4177 --ignore-lock",
      startServerReadyPattern: "127.0.0.1:4177",
      url: [
        "/",
        "/aviso-legal",
        "/privacidad",
        "/terminos",
        "/cookies",
        aboutPath,
        contactPath,
        economicMovesPath,
        localityIndex.path,
        ...publishedLocalities.map(({ path }) => path),
        serviceIndexPath,
        ...publishedServices.map(({ path }) => path),
        ...publishedNationalRoutes.map(({ path }) => path),
      ].map((path) => `http://127.0.0.1:4177${path}`),
      numberOfRuns: 3,
      settings: {
        onlyCategories: ["performance", "accessibility", "seo"],
        chromeFlags: "--no-sandbox",
        blockedUrlPatterns: [
          "*googletagmanager.com/*",
          "*googleadservices.com/*",
          "*rollbar.com/*",
          "*fonts.googleapis.com/*",
          "*fonts.gstatic.com/*",
          "*googleusercontent.com/*",
        ],
      },
    },
    assert: {
      aggregationMethod: "median",
      assertions: {
        "categories:performance": ["error", { minScore: 0.85 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.95 }],
      },
    },
    upload: { target: "filesystem", outputDir: "reports/lighthouse" },
  },
};
