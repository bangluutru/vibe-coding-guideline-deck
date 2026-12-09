export default {
  worker: {
    name: "vibe-coding-guideline-deck",
    compatibilityDate: "2026-12-09",
    workersDev: true,
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
  },
};
