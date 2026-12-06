// HA loads configuration controls lazily. Use its configuration route loader,
// as other custom panels do, before assigning properties to native controls.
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
  const resolver = document.createElement(
    "partial-panel-resolver",
  ) as HTMLElement & {
    _getRoutes(panels: Array<{ url_path: string; component_name: string }>): {
      routes: Record<string, { load(): Promise<void> }>;
    };
  };

  await resolver
    ._getRoutes([{ url_path: "config", component_name: "config" }])
    .routes.config.load();
  await customElements.whenDefined("ha-panel-config");

  // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
  const config = document.createElement("ha-panel-config") as HTMLElement & {
    routerOptions: {
      routes: {
        automation: { load(): Promise<void> };
        integrations: { load(): Promise<void> };
      };
    };
  };

  await Promise.all([
    config.routerOptions.routes.automation.load(),
    config.routerOptions.routes.integrations.load(),
  ]);

  // Older configuration pages do not import the app bar used by this panel.
  // The history route registers it alongside the chart we also use.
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

// Load HA's own chart implementation through its lazy history panel route.
// The timeline component accepts supplied data and does not fetch recorder history.
let historyChartLoad: Promise<void> | undefined;

export function loadHaHistoryChart() {
  if (customElements.get("state-history-chart-timeline")) {
    return Promise.resolve();
  }

  historyChartLoad ??= (async () => {
    await customElements.whenDefined("partial-panel-resolver");

    // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
    const resolver = document.createElement(
      "partial-panel-resolver",
    ) as HTMLElement & {
      _getRoutes(panels: Array<{ url_path: string; component_name: string }>): {
        routes: Record<string, { load(): Promise<void> }>;
      };
    };

    await resolver
      ._getRoutes([{ url_path: "history", component_name: "history" }])
      .routes.history.load();

    if (!customElements.get("state-history-chart-timeline")) {
      throw new Error("Home Assistant history chart is unavailable");
    }
  })().catch((cause: unknown) => {
    historyChartLoad = undefined;
    throw cause;
  });

  return historyChartLoad;
}
