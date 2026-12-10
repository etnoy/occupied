import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "occupied-docs",
    compatibilityDate: "2026-12-01",
    workersDev: true,
    previewUrls: true,
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
      },
    },
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
