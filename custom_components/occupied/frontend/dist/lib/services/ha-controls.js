// Generated from custom_components/occupied/frontend/src/lib/services/ha-controls.ts by pnpm run build. Do not edit.
export async function loadHaControls() {
  if (
    customElements.get("ha-selector") &&
    customElements.get("ha-top-app-bar-fixed") &&
    customElements.get("ha-code-editor")
  ) {
    return;
  }
  await customElements.whenDefined("partial-panel-resolver");
  // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
  const resolver = document.createElement("partial-panel-resolver");
  await resolver
    ._getRoutes([{ url_path: "config", component_name: "config" }])
    .routes.config.load();
  await customElements.whenDefined("ha-panel-config");
  // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
  const config = document.createElement("ha-panel-config");
  await Promise.all([
    config.routerOptions.routes.automation.load(),
    config.routerOptions.routes.integrations.load(),
  ]);
  if (!customElements.get("ha-top-app-bar-fixed")) {
    await resolver
      ._getRoutes([{ url_path: "history", component_name: "history" }])
      .routes.history.load();
  }
  await Promise.all([
    customElements.whenDefined("ha-selector"),
    customElements.whenDefined("ha-top-app-bar-fixed"),
    customElements.whenDefined("ha-code-editor"),
  ]);
}
let historyChartLoad;
export function loadHaHistoryChart() {
  if (customElements.get("state-history-chart-timeline")) {
    return Promise.resolve();
  }
  historyChartLoad ??= (async () => {
    await customElements.whenDefined("partial-panel-resolver");
    // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
    const resolver = document.createElement("partial-panel-resolver");
    await resolver
      ._getRoutes([{ url_path: "history", component_name: "history" }])
      .routes.history.load();
    if (!customElements.get("state-history-chart-timeline")) {
      throw new Error("Home Assistant history chart is unavailable");
    }
  })().catch((cause) => {
    historyChartLoad = undefined;
    throw cause;
  });
  return historyChartLoad;
}
