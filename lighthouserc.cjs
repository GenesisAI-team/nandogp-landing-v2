module.exports = {
  ci: {
    collect: {
      startServerCommand:
        "pnpm preview --host 127.0.0.1 --port 4177 --ignore-lock",
      startServerReadyPattern: "127.0.0.1:4177",
      url: ["/", "/aviso-legal", "/privacidad", "/terminos", "/cookies"].map(
        (path) => `http://127.0.0.1:4177${path}`,
      ),
      numberOfRuns: 1,
      settings: {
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
      assertions: {
        "categories:performance": ["error", { minScore: 0.85 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.95 }],
      },
    },
    upload: { target: "filesystem", outputDir: "reports/lighthouse" },
  },
};
