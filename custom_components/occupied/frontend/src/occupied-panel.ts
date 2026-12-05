import { lookup } from "./lib/utils/lookup.js";
import { isObject } from "./lib/utils/value-guards.js";
import type { WebSocketMessage } from "./lib/types.js";
import type {
  Program,
  Catalog,
  RuntimeSnapshot,
  ProgramDocument,
  StepEditor,
  StepForm,
  Path,
  Issue,
  HomeAssistant,
  HaSelector,
  HaGenericPicker,
  WebSocketResponses,
  PreviewResult,
  Tab,
  InstanceDocument,
  RandomEditorState,
  RandomForm,
  LivePreviewSession,
  Plan,
  JsonValue,
} from "./lib/types.js";
import { scheduleToday } from "./lib/utils/time-format.js";
import { errorMessage, required } from "./lib/utils/util.js";
import { copy, set } from "./lib/models/model.js";
import {
  runConditionForm,
  runConditionErrors,
  runConditionValue,
  actionFormTargets,
  offEntityConflictIssues,
} from "./lib/models/run-condition.js";
import type { RunConditionForm } from "./lib/models/run-condition.js";
import styles from "./app.css";
import { translator } from "./lib/i18n/translations.js";
import { mount, unmount, flushSync } from "svelte";
import { writable } from "svelte/store";
import App from "./App.svelte";
import { PreviewController } from "./lib/controllers/preview-controller.js";
import { PanelSubscription } from "./lib/services/subscription.js";
import { PanelRecovery } from "./lib/services/panel-recovery.js";
import { loadHaControls } from "./lib/services/ha-controls.js";
import { hasStepChanges } from "./lib/models/step-model.js";
import { hasRandomChanges } from "./lib/models/random-model.js";
import { liveRunning, mergeLiveSession } from "./lib/utils/live-preview.js";

type PanelConfig = { config?: { config_entry_id?: string } };

// Browsers ignore @property inside shadow roots, and Tailwind's shadow, ring
// and transform utilities depend on those registrations. Register them once
// for the document; they only define custom property defaults.
function registerStyleProperties() {
  const id = "occupied-style-properties";

  if (document.getElementById(id)) {
    return;
  }

  const properties = styles.match(/@property\s+[\w-]+\s*\{[^}]*\}/g);

  if (!properties) {
    return;
  }

  const style = document.createElement("style");
  style.id = id;
  style.textContent = properties.join("\n");
  document.head.append(style);
}

function isInstalledWarning(issue: Issue) {
  return (
    issue.severity === "warning" &&
    [
      "entity_unavailable",
      "service_missing",
      "service_unsupported_entities",
      "remote_activity_unknown",
    ].includes(issue.code || "")
  );
}

export class OccupiedPanel extends HTMLElement {
  declare shadowRoot: ShadowRoot;

  draft?: Program;
  saved?: Program;
  document?: ProgramDocument;
  catalog: Catalog = { entities: [], services: {} };
  revision = "";
  stale = false;
  dirty = false;

  // Draft edits bump version; validatedVersion records the last valid one.
  version = 0;
  validatedVersion = -1;

  issues: Array<Issue> = [];
  error = "";
  busy = false;

  // Incremented on reload/disconnect so late responses are discarded.
  epoch = 0;

  // View state
  tab: Tab = "steps";
  t = translator("en");
  stepEditor: StepEditor | null = null;
  randomEditor: RandomEditorState | null = null;

  get activeEditor() {
    return this.stepEditor || this.randomEditor;
  }

  get hasEditorChanges() {
    return this.stepEditor
      ? hasStepChanges(this.stepEditor)
      : this.hasRunConditionChanges ||
          (!!this.randomEditor && hasRandomChanges(this.randomEditor));
  }

  pendingStepExit: (() => void) | null = null;
  selectedStep: string | null = null;
  preview?: PreviewResult;
  previewProgram?: Program;
  previewDate = "";
  liveSession: LivePreviewSession | null = null;
  livePlan?: Plan;
  liveProgram?: Program;
  liveVisible = false;
  liveReady = false;
  liveBusy = false;
  liveStopping = false;
  liveCanAdvance = false;
  schedulingPaused = false;
  runtimeSnapshot: RuntimeSnapshot = {};
  runtimeSubscriptionError = "";
  runConditionForm: RunConditionForm | null = null;
  runConditionOriginal: RunConditionForm | null = null;
  runConditionErrors: Record<string, string> = {};

  get hasRunConditionChanges() {
    return (
      JSON.stringify(this.runConditionForm) !==
      JSON.stringify(this.runConditionOriginal)
    );
  }

  openRunCondition() {
    if (!this.draft) {
      return;
    }

    this.runConditionForm = runConditionForm(this.draft.run_condition);
    this.runConditionOriginal = copy(this.runConditionForm);
    this.runConditionErrors = {};
    this.flush();
  }

  updateRunCondition() {
    if (this.runConditionForm) {
      this.runConditionForm = {
        ...this.runConditionForm,
        states: [...this.runConditionForm.states],
      };
    }

    this.version++;
    this.runConditionErrors = {};
    this.flush();
  }

  async saveRunCondition() {
    if (
      !this.draft ||
      !this.document ||
      !this.runConditionForm ||
      this.yamlDirty ||
      this.busy
    ) {
      return;
    }

    this.runConditionErrors = runConditionErrors(
      this.runConditionForm,
      this.draft,
    );

    if (Object.keys(this.runConditionErrors).length > 0) {
      this.flush();

      return;
    }

    const candidate = copy(this.draft);
    const config = runConditionValue(this.runConditionForm);

    if (config) {
      candidate.run_condition = config;
    } else {
      delete candidate.run_condition;
    }

    if (this.document.source === "file") {
      this.change([], candidate);
      this.openRunCondition();
      await this.exportYaml();

      return;
    }

    await this.save(candidate);

    if (
      this.dirty ||
      this.error ||
      this.issues.some((issue) => issue.severity === "error")
    ) {
      return;
    }

    this.openRunCondition();
    await this.exportYaml();
  }

  get liveRunning() {
    return liveRunning(this.liveSession);
  }

  yaml = "";
  yamlSaved = "";
  yamlRevision = "";

  get yamlDirty() {
    return this.yaml !== this.yamlSaved;
  }

  _hass!: HomeAssistant;
  _loading = false;
  instances: Array<InstanceDocument> = [];

  get today() {
    return scheduleToday(
      this._hass?.config?.time_zone || this.document?.timezone,
    );
  }

  selectedEntry: string | null = null;
  private _instancesReady = false;
  private _instancesFailed = false;
  private _instancesRequest?: Promise<boolean>;
  private _instancesEpoch = 0;
  private _panel?: PanelConfig;
  private _loadedEntry: string | null = null;
  private _failedEntry: string | null = null;
  private updates = writable(0);
  private updateRevision = 0;
  private component?: ReturnType<typeof mount>;
  private readonly instanceSubscription = new PanelSubscription<
    Array<InstanceDocument>
  >(
    () => this.isConnected,
    (error) => {
      this._instancesReady = false;
      this._instancesFailed = true;
      this.fail(error);
      this.recovery.schedule(1000);
    },
  );
  private readonly runtimeSubscription = new PanelSubscription<RuntimeSnapshot>(
    () => this.isConnected,
    (error) => {
      this.runtimeSubscriptionError = this.t(errorMessage(error));
      this.recovery.schedule(1000);
      this.previewController.invalidate();
      this.flush();
    },
  );
  private readonly previewController = new PreviewController(
    this,
    () => this._loadedEntry,
  );

  private startupComplete = false;
  private startupGeneration = 0;
  private readonly startupSubscription = new PanelSubscription<unknown>(
    () => this.isConnected,
    () => this.recovery.schedule(1000),
  );

  get starting() {
    const state = this._hass?.config?.state;

    return !this.startupComplete && state !== undefined && state !== "RUNNING";
  }

  private async _waitForStartup() {
    if (!this.starting) {
      return false;
    }

    this.flush();
    const generation = this.startupGeneration;
    await this.startupSubscription.subscribe(
      this._hass.connection,
      { type: "subscribe_events", event_type: "homeassistant_started" },
      () => this._startupFinished(),
      async () => {
        // The event may have fired before the subscription was established.
        const config = await this._hass.callWS<{ state: string }>({
          type: "get_config",
        });

        if (
          generation === this.startupGeneration &&
          config.state === "RUNNING"
        ) {
          this._startupFinished();
        }
      },
    );

    return this.starting;
  }

  private _startupFinished() {
    this.startupComplete = true;
    this.startupSubscription.dispose();
    this.flush();
    this.recovery.schedule(0);
  }

  private readonly recovery = new PanelRecovery(
    () => this._refreshEnvironment(),
    () => this._reconnect(),
    () => this._reconnect(),
  );

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set hass(value: HomeAssistant) {
    const localeChanged =
      this._hass?.locale?.language !== value?.locale?.language ||
      this._hass?.locale?.time_format !== value?.locale?.time_format;

    const changed = this._hass?.connection !== value?.connection;
    const languageChanged = this._hass?.language !== value?.language;
    this._hass = value;

    if (languageChanged) {
      this.t = translator(value?.language);
    }

    for (const selector of this.shadowRoot.querySelectorAll<
      HaSelector | HaGenericPicker
    >("ha-selector,ha-generic-picker")) {
      selector.hass = value;
    }

    if (localeChanged) {
      this.flush();
    }

    if (changed) {
      this._reconnect();
    }

    if (this.isConnected) {
      this.recovery.connect(value.connection);
      this.recovery.observe(value.states, [this.saved, this.draft]);

      if (changed && this.document) {
        this.recovery.schedule();
      }
    }

    void this._load();
  }

  set panel(value: PanelConfig) {
    this._panel = value;
    void this._load();
  }

  set narrow(value: boolean) {
    const narrow = !!value;

    if (this.hasAttribute("narrow") === narrow) {
      return;
    }

    this.toggleAttribute("narrow", narrow);
    this.flush();
  }

  set route(_value: { path?: string }) {
    void this._load();
  }

  get selectedInstance() {
    return this.instances.find(
      (item) => item.config_entry_id === this.selectedEntry,
    );
  }

  get entryLoaded() {
    return this._loadedEntry === this.selectedEntry;
  }

  connectedCallback() {
    if (this._hass?.connection) {
      this.recovery.connect(this._hass.connection);
    }

    if (!this.component) {
      registerStyleProperties();
      const style = document.createElement("style");
      style.textContent = styles;
      this.shadowRoot.append(style);
      this.component = mount(App, {
        target: this.shadowRoot,
        props: { panel: this, updates: this.updates },
      });
      this.flush();
    }

    void this._load();
    window.addEventListener("beforeunload", this._beforeUnload);
    globalThis.addEventListener("location-changed", this._locationChanged);
    globalThis.addEventListener("popstate", this._locationChanged);
    document.addEventListener(
      "visibilitychange",
      this.previewController.visibilityChanged,
    );
  }

  disconnectedCallback() {
    this.recovery.dispose();
    this.startupSubscription.dispose();
    this.startupComplete = false;
    this.startupGeneration++;

    if (this.component) {
      void unmount(this.component);
      this.component = undefined;
    }

    this.shadowRoot.replaceChildren();
    this._invalidateRequests();
    this._loadedEntry = null;
    this._disposeSubscription();
    this._disposeInstances();
    this._instancesReady = false;
    window.removeEventListener("beforeunload", this._beforeUnload);
    globalThis.removeEventListener("location-changed", this._locationChanged);
    globalThis.removeEventListener("popstate", this._locationChanged);
    document.removeEventListener(
      "visibilitychange",
      this.previewController.visibilityChanged,
    );
  }

  private _locationChanged = () => void this._load();
  private _beforeUnload = (event: BeforeUnloadEvent) => {
    if (!(this.dirty || this.yamlDirty || this.hasEditorChanges)) {
      return;
    }

    event.preventDefault();
    event.returnValue = "";
  };

  private _reconnect() {
    this.startupSubscription.dispose();
    this.startupComplete = false;
    this.startupGeneration++;
    this._invalidateRequests();
    this._loadedEntry = null;
    this._disposeSubscription();
    this._disposeInstances();
    this._instancesReady = false;
  }

  private async _refreshEnvironment(): Promise<boolean> {
    if (!this.isConnected || !this._hass || !this._panel) {
      return true;
    }

    if (this.starting && (await this._waitForStartup())) {
      return false;
    }

    if (this.busy || this._loading) {
      return false;
    }

    this._failedEntry = null;
    this._instancesFailed = false;
    await this._load();

    if (!this._instancesReady) {
      return false;
    }

    if (!this.selectedEntry) {
      return true;
    }

    if (!this._loadedEntry || !this.draft || !this.document) {
      return false;
    }

    const epoch = this.epoch;
    const version = this.version;
    const revision = this.revision;
    const issues = this.issues;

    try {
      await this._subscribeInstances();
      await this._subscribe();

      const [doc, catalog, validation] = await Promise.all([
        this.ws("program"),
        this.ws("catalog"),
        this.ws("editor_validate", { program: copy(this.draft) }),
      ]);

      if (epoch !== this.epoch) {
        return true;
      }

      if (
        version !== this.version ||
        revision !== this.revision ||
        this.busy ||
        issues !== this.issues
      ) {
        return false;
      }

      // Availability updates must not reset a draft, editor, YAML, or preview.
      this.document = doc;
      this.saved = doc.program;
      this.catalog = catalog;
      this.stale = doc.revision !== this.revision;
      this.issues = [
        ...this.issues.filter((issue) => !isInstalledWarning(issue)),
        ...(validation.issues || []).filter((issue) =>
          isInstalledWarning(issue),
        ),
      ];
      this.flush();

      if (
        this.stale &&
        !this.dirty &&
        !this.yamlDirty &&
        !this.activeEditor &&
        !this.hasRunConditionChanges
      ) {
        await this.reloadSaved();
      }

      return this.instanceSubscription.active && !this.runtimeSubscriptionError;
    } catch {
      // Startup requests may fail until HA and the integration finish loading.
      return epoch !== this.epoch;
    }
  }

  private _disposeInstances() {
    this._instancesEpoch++;
    this._instancesRequest = undefined;
    this._instancesFailed = false;
    this._failedEntry = null;
    this.instanceSubscription.dispose();
  }

  private _subscribeInstances() {
    return this.instanceSubscription.subscribe(
      this._hass.connection,
      { type: "occupied/instances_subscribe" },
      (instances) => {
        const wasLoaded = this.selectedInstance?.loaded;
        this.instances = instances;

        if (!wasLoaded && this.selectedInstance?.loaded) {
          this._failedEntry = null;
        }

        this.flush();

        if (!this.selectedInstance?.loaded && this._loadedEntry) {
          this._invalidateRequests();
          this._loadedEntry = null;
          this._disposeSubscription();
        }

        void this._load();
      },
    );
  }

  private _writeSelection(entry: string, replace = false) {
    const url = new URL(location.href);
    url.searchParams.set("config_entry", entry);
    history[replace ? "replaceState" : "pushState"](null, "", url);
    globalThis.dispatchEvent(new Event("location-changed"));
  }

  private _canSwitchInstance() {
    return (
      !(this.dirty || this.yamlDirty || this.hasEditorChanges) ||
      globalThis.confirm(this.t("instance_switch_confirm"))
    );
  }

  private _invalidateRequests() {
    this.epoch++;
    this._loading = this.busy = this.liveBusy = this.liveStopping = false;
  }

  private _resetInstance(entry: string) {
    if (this.selectedEntry) {
      this.recovery.reset();
    }

    this._invalidateRequests();
    this._disposeSubscription();
    this._loadedEntry = null;
    this._failedEntry = null;
    this.selectedEntry = entry;
    Object.assign(this, {
      draft: undefined,
      saved: undefined,
      document: undefined,
      catalog: { entities: [], services: {} },
      revision: "",
      stale: false,
      dirty: false,
      version: 0,
      validatedVersion: -1,
      issues: [],
      error: "",
      tab: "steps",
      stepEditor: null,
      randomEditor: null,
      pendingStepExit: null,
      selectedStep: null,
      preview: undefined,
      previewProgram: undefined,
      previewDate: "",
      liveSession: null,
      livePlan: undefined,
      liveProgram: undefined,
      liveVisible: false,
      liveReady: false,
      liveCanAdvance: false,
      schedulingPaused: false,
      runtimeSnapshot: {},
      runtimeSubscriptionError: "",
      runConditionForm: null,
      runConditionOriginal: null,
      runConditionErrors: {},
      yaml: "",
      yamlSaved: "",
      yamlRevision: "",
    });
    this.renderView();
  }

  ws<K extends keyof WebSocketResponses>(
    type: K,
    data: WebSocketMessage = {},
  ): Promise<WebSocketResponses[K]> {
    return this._hass.callWS<WebSocketResponses[K]>({
      type: `occupied/${type}`,
      config_entry_id: this._loadedEntry,
      ...data,
    });
  }

  private _disposeSubscription() {
    this.previewController.disconnect();
    this.runtimeSubscription.dispose();
  }

  private async _subscribe() {
    if (
      !this.isConnected ||
      !this._loadedEntry ||
      !this._hass?.connection ||
      this.runtimeSubscription.active
    ) {
      return;
    }

    this.runtimeSubscriptionError = "";
    this.previewController.disconnect();
    this.previewController.connect(this._hass.connection);
    await this.runtimeSubscription.subscribe(
      this._hass.connection,
      { type: "occupied/subscribe", config_entry_id: this._loadedEntry },
      (snapshot) => this._onSnapshot(snapshot),
      () => this.recoverLivePreview(),
    );
    this.flush();
  }

  private _onSnapshot(snapshot: RuntimeSnapshot) {
    this.runtimeSnapshot = snapshot;

    if (snapshot.loaded === false) {
      this.previewController.invalidate();
    }

    this.schedulingPaused = snapshot.paused ?? this.schedulingPaused;

    if (snapshot.live_preview !== undefined) {
      const changedSession = this.liveSession?.id !== snapshot.live_preview?.id;
      this.liveSession = mergeLiveSession(
        this.liveSession,
        snapshot.live_preview,
      );

      if (changedSession) {
        this.liveReady = false;
        void this.recoverLivePreview();
      }
    }

    if (snapshot.configuration_source && this.document) {
      this.document.configuration_source = snapshot.configuration_source;
      this.document.source = snapshot.configuration_source.mode;
    }

    this.stale = !!(
      snapshot.source_revision &&
      this.revision &&
      snapshot.source_revision !== this.revision
    );
    this.flush();

    if (
      this.stale &&
      !this.dirty &&
      !this.busy &&
      !this.activeEditor &&
      !this.hasRunConditionChanges
    ) {
      void this.reloadSaved();
    }
  }

  private async _loadInstances() {
    if (this._instancesReady) {
      return true;
    }

    if (this._instancesFailed) {
      return false;
    }

    if (!this._instancesRequest) {
      const epoch = this._instancesEpoch;
      this._instancesRequest = (async () => {
        try {
          const instances = await this._hass.callWS<Array<InstanceDocument>>({
            type: "occupied/instances",
          });

          if (epoch !== this._instancesEpoch || !this.isConnected) {
            return false;
          }

          this.instances = instances;
          this._instancesReady = true;
          this.error = "";
          void this._subscribeInstances();

          return true;
        } catch (error) {
          if (epoch === this._instancesEpoch) {
            this._instancesFailed = true;
            this.fail(error);
            this.recovery.schedule(1000);
          }

          return false;
        }
      })();
    }

    const request = this._instancesRequest;

    try {
      return await request;
    } finally {
      if (this._instancesRequest === request) {
        this._instancesRequest = undefined;
      }
    }
  }

  private async _load() {
    if (!this.isConnected || !this._hass || !this._panel) {
      return;
    }

    if (this.starting && (await this._waitForStartup())) {
      return;
    }

    if (!this._instancesReady && !(await this._loadInstances())) {
      return;
    }

    const entry =
      new URLSearchParams(location.search).get("config_entry") ||
      this._panel.config?.config_entry_id ||
      this.selectedEntry ||
      this.instances.find((item) => item.loaded)?.config_entry_id ||
      this.instances[0]?.config_entry_id;

    if (!entry) {
      this.flush();

      return;
    }

    if (entry !== this.selectedEntry) {
      if (this.busy || !this._canSwitchInstance()) {
        if (this.selectedEntry) {
          this._writeSelection(this.selectedEntry, true);
        }

        return;
      }

      this._resetInstance(entry);
    }

    if (
      !this.selectedInstance?.loaded ||
      this._loading ||
      this._failedEntry === entry ||
      this._loadedEntry === entry
    ) {
      if (
        this._loadedEntry === entry &&
        !this._loading &&
        !this.runtimeSubscriptionError
      ) {
        void this._subscribe();
      }

      return;
    }

    this._loading = true;
    this.flush();
    this._disposeSubscription();
    const epoch = ++this.epoch;
    this._loadedEntry = entry;

    try {
      const [doc, catalog] = await Promise.all([
        this.ws("program"),
        this.ws("catalog"),
        loadHaControls(),
      ]);

      if (epoch !== this.epoch) {
        return;
      }

      if (
        this.draft &&
        (doc.revision === this.revision ||
          this.dirty ||
          this.yamlDirty ||
          this.activeEditor ||
          this.hasRunConditionChanges)
      ) {
        this.document = doc;
        this.saved = doc.program;
        this.stale = doc.revision !== this.revision;
      } else {
        this.adopt(doc);
        this.resetDraft();
      }

      this.catalog = catalog;
      this.recovery.observe(this._hass.states, [this.saved, this.draft]);
      this._failedEntry = null;
      this.error = "";
      this.renderView();
      void this._subscribe();
    } catch (error) {
      if (epoch === this.epoch) {
        this._loadedEntry = null;
        this._failedEntry = entry;
        this.fail(error);
        this.recovery.schedule(1000);
      }
    } finally {
      if (epoch === this.epoch) {
        this._loading = false;
        this.flush();
      }
    }
  }

  flush() {
    if (this.component) {
      flushSync(() => this.updates.set(++this.updateRevision));
    }
  }

  renderView() {
    if (this.tab === "preview") {
      void this.previewController.loadPreview();
    }

    this.flush();
  }

  navigate(tab: Tab) {
    if (this.activeEditor) {
      this.requestStepExit(() => {
        this.navigate(tab);
      });

      return;
    }

    if (this.tab === tab) {
      return;
    }

    if (this.yamlDirty || this.hasRunConditionChanges) {
      if (!globalThis.confirm(this.t("view_switch_confirm"))) {
        return;
      }

      this.yaml = this.yamlSaved;
      this.runConditionForm = null;
      this.runConditionOriginal = null;
      this.runConditionErrors = {};
      this.error = "";
      this.issues = [];
    }

    this.tab = tab;

    if (tab === "preview") {
      void this.recoverLivePreview();
    }

    this.renderView();
  }

  requestStepExit(action: () => void) {
    const editor = this.activeEditor;

    if (!editor) {
      action();

      return;
    }

    if (this.hasEditorChanges) {
      this.pendingStepExit = action;
      this.flush();

      return;
    }

    this.finishStepExit(action);
  }

  cancelStepExit() {
    this.pendingStepExit = null;
    this.flush();
  }

  confirmStepExit() {
    const action = this.pendingStepExit;

    if (action) {
      this.finishStepExit(action);
    }
  }

  private finishStepExit(action: () => void) {
    this.pendingStepExit = null;
    this.stepEditor = null;
    this.randomEditor = null;
    this.selectedStep = null;
    this.error = "";
    this.issues = [];
    this.version++;
    action();
    this.renderView();
  }

  retry() {
    this._failedEntry = null;
    this._instancesFailed = false;
    this._instancesReady = false;

    if (this._loadedEntry && this.selectedInstance?.loaded) {
      void this._subscribe();
    }

    void this._load();
  }

  get recovering() {
    const recoveryYaml = this.document?.recovery_yaml;

    return recoveryYaml !== null && recoveryYaml !== undefined;
  }

  notices() {
    const t = this.t;
    const programNotice = this.stale ? t("draft_revision_conflict_hint") : "";

    return [
      programNotice,
      this.runtimeSubscriptionError
        ? t("runtime_subscription_failed_hint")
        : "",
      this.recovering ? t("stored_program_invalid_hint") : "",
      this.document?.source === "file" &&
      this.document.configuration_source?.status === "error"
        ? t("managed_file_error")
        : "",
    ]
      .filter(Boolean)
      .join(" · ");
  }

  private adopt(doc: ProgramDocument) {
    this.preview = undefined;
    this.previewProgram = undefined;
    this.document = doc;
    this.saved = doc.program;
    this.revision = doc.revision;
    this.yamlRevision ||= doc.revision;
    this.stale = false;
  }

  private resetDraft() {
    this.draft = copy(this.saved);
    this.runConditionForm = null;
    this.runConditionOriginal = null;
    this.runConditionErrors = {};
    this.dirty = false;
    this.version++;
    this.validatedVersion = -1;
    this.issues = [];
  }

  discardEdits(render = true) {
    this.resetDraft();
    this.yaml = this.yamlSaved;
    this.error = "";

    if (render) {
      this.renderView();
    }
  }

  discardYaml() {
    this.yaml = this.yamlSaved;
    this.error = "";
    this.issues = [];
    this.flush();
  }

  change(path: Path, value: Program | JsonValue | undefined, rerender = false) {
    if (this.recovering) {
      return;
    }

    if (path.length === 0) {
      // SAFETY: An empty editor path replaces the root with the program supplied by the program editor.
      this.draft = value as Program;
    } else {
      set(required(this.draft), path, value);
    }

    this.edited(rerender);
  }

  edited(rerender = false) {
    this.version++;
    this.dirty = true;
    this.validatedVersion = -1;

    if (rerender) {
      this.renderView();
    } else {
      this.flush();
    }
  }

  fail(cause: unknown) {
    this.error = this.t(errorMessage(cause));
    this.flush();
  }

  attempt(action: () => void) {
    try {
      action();
    } catch (error) {
      this.fail(error);
    }
  }

  async run<T>(action: (epoch: number) => Promise<T>): Promise<T | undefined> {
    if (this.busy) {
      return;
    }

    this.busy = true;
    this.error = "";
    this.flush();
    const epoch = this.epoch;

    try {
      return await action(epoch);
    } catch (error) {
      if (epoch === this.epoch) {
        if (isRevisionConflict(error)) {
          this.stale = true;
        }

        this.fail(error);
      }
    } finally {
      if (epoch === this.epoch) {
        this.busy = false;
        this.flush();
      }
    }
  }

  showIssues(result: { valid?: boolean; issues?: Array<Issue> }) {
    this.issues = result.issues || [];
    this.flush();

    if (result.valid === false && this.issues.length === 0) {
      this.fail(this.t("preview_infeasible_error"));
    }
  }

  visibleIssues() {
    if (this.starting) {
      return [];
    }

    const issues = new Map<string, Issue>();

    for (const issue of [
      ...(this.document?.warnings || []),
      ...this.issues.filter(
        (issue) => this.yamlDirty || issue.code !== "off_entity_conflict",
      ),
      ...this.offEntityConflicts(),
    ]) {
      const key = JSON.stringify([
        issue.severity,
        issue.code,
        issue.model_path || issue.path || "$",
        issue.message,
      ]);

      issues.set(key, issue);
    }

    return [...issues.values()];
  }

  offEntityConflicts() {
    if (!this.draft) {
      return [];
    }

    const program = copy(this.draft);

    if (this.runConditionForm) {
      program.run_condition = runConditionValue(this.runConditionForm);
    }

    if (this.stepEditor) {
      (program.steps ||= {})[this.stepEditor.id] = {
        timing: {},
        ...actionFormTargets(this.stepEditor.form),
      };
    }

    if (this.randomEditor) {
      const { form, id } = this.randomEditor;
      (program.random ||= {})[id] = {
        start: {},
        end: {},
        on: actionFormTargets(form.on),
        off: actionFormTargets(
          form.sameEntities
            ? { ...form.off, entities: form.on.entities }
            : form.off,
        ),
      };
    }

    return offEntityConflictIssues(program, this.t);
  }

  focusIssue(issue: Issue) {
    const editor = this.activeEditor;

    if (!editor) {
      return;
    }

    const path = issue.model_path || [],
      prefix = editor.candidatePath || [];

    if (prefix.length === 0 || prefix.some((key, i) => path[i] !== key)) {
      this.fail(this.t("step_edit_in_progress_hint"));

      return;
    }

    const field = this.randomEditor
      ? randomEditorField(path.slice(prefix.length), this.randomEditor.form)
      : editorField(path.slice(prefix.length), required(this.stepEditor).form);

    editor.errors[field] = issue.message;
    this.renderView();
    this.shadowRoot
      .querySelector<HTMLElement>(`[data-builder-field="${CSS.escape(field)}"]`)
      ?.focus();
  }

  validate() {
    const version = this.version,
      draft = copy(this.draft);

    return this.run(async (epoch) => {
      const result = await this.ws("editor_validate", { program: draft });

      if (epoch !== this.epoch || version !== this.version) {
        return;
      }

      this.showIssues(result);

      if (result.valid) {
        this.validatedVersion = version;
      }
    });
  }

  save(candidate?: Program) {
    if (this.document?.source === "file" || this.stale || this.recovering) {
      return;
    }

    const version = this.version,
      draft = copy(candidate || this.draft),
      expected = this.revision,
      editor = this.activeEditor,
      editorKind = this.randomEditor ? "random" : "step",
      submittedForm = editor ? copy(editor.form) : null;

    return this.run(async (epoch) => {
      const validation = await this.ws("editor_validate", { program: draft });

      if (epoch !== this.epoch) {
        return;
      }

      if (version !== this.version) {
        this.fail(this.t("save_newer_edits_hint"));

        return;
      }

      this.showIssues(validation);

      if (!validation.valid) {
        if (editor && this.issues.length > 0) {
          this.focusIssue(
            this.issues.find((i) => i.severity !== "warning") || this.issues[0],
          );
        }

        return;
      }

      this.validatedVersion = version;

      const result = await this.ws("save", {
        program: draft,
        expected_revision: expected,
      });

      if (epoch !== this.epoch) {
        return;
      }

      if (!result.valid) {
        return this.showIssues(result);
      }

      this.adopt({ ...this.document, ...result, needs_apply: false });

      if (editor && this.activeEditor === editor) {
        this.draft = copy(result.program);
        this.dirty = false;

        if (this.stepEditor) {
          this.selectedStep = editor.id;
        }

        editor.existing = true;

        if (this.randomEditor) {
          // SAFETY: The active editor kind selects the corresponding submitted form captured before the asynchronous request.
          this.randomEditor.original = submittedForm as RandomForm;
        } else {
          // SAFETY: The active editor kind selects the corresponding submitted form captured before the asynchronous request.
          required(this.stepEditor).original = submittedForm as StepForm;
        }

        if (version !== this.version) {
          this.fail(this.t("saved_newer_edits_hint"));

          return;
        }

        this.stepEditor = null;
        this.randomEditor = null;
      }

      if (version === this.version) {
        this.draft = copy(result.program);
        this.dirty = false;
        this.renderView();

        if (editor) {
          this.shadowRoot
            .getElementById(`${editorKind}-card-${editor.id}`)
            ?.focus({ preventScroll: true });
        }

        return true;
      }

      this.dirty = true;
    });
  }

  async reloadSaved(discard = false) {
    if (
      this.busy ||
      ((this.dirty ||
        this.yamlDirty ||
        this.activeEditor ||
        this.hasRunConditionChanges) &&
        !discard)
    ) {
      return;
    }

    const version = this.version;
    const epoch = this.epoch;
    let reloaded = false;

    await this.run(async (epoch) => {
      const doc = await this.ws("program");

      if (epoch !== this.epoch || version !== this.version) {
        return;
      }

      this.adopt(doc);
      this.resetDraft();
      this.stepEditor = null;
      this.randomEditor = null;
      reloaded = true;
    });

    if (!(reloaded && epoch === this.epoch)) {
      return;
    }

    if (!this.yamlDirty) {
      await this.exportYaml();
    }

    if (epoch === this.epoch) {
      this.renderView();
    }
  }

  movePreviewDay(days: number) {
    return this.previewController.movePreviewDay(days);
  }

  selectPreviewDate(date: string) {
    return this.previewController.selectPreviewDate(date);
  }

  recoverLivePreview() {
    return this.previewController.recoverLivePreview();
  }

  startLivePreview() {
    return this.previewController.startLivePreview();
  }

  nextLiveEvent() {
    return this.previewController.nextLiveEvent();
  }

  stopLivePreview() {
    return this.previewController.stopLivePreview();
  }

  resumeScheduling() {
    return this.previewController.resumeScheduling();
  }

  refreshPreviewSchedule() {
    return this.previewController.refreshPreviewSchedule();
  }

  discardRecovery() {
    const document = this.document;

    if (
      !document ||
      !this.recovering ||
      this.stale ||
      this.busy ||
      !globalThis.confirm(this.t("discard_preserved_program_confirm"))
    ) {
      return;
    }

    const yaml = this.yaml;
    const program = copy(document.program);
    const expected = this.revision;

    return this.run(async (epoch) => {
      const result = await this.ws("save", {
        program,
        expected_revision: expected,
        discard_recovery: true,
      });

      if (epoch !== this.epoch) {
        return;
      }

      if (!result.valid) {
        return this.showIssues(result);
      }

      const hasNewerYaml = this.yaml !== yaml;
      const newerYaml = hasNewerYaml ? this.yaml : "";
      this.adopt({ ...this.document, ...result, needs_apply: false });
      this.resetDraft();
      this.yamlSaved = "";
      this.yaml = newerYaml;
      this.yamlRevision = result.revision;
      this.tab = hasNewerYaml ? "settings" : "steps";
      this.renderView();
    });
  }

  saveYaml() {
    if (this.document?.source === "file" || this.stale || !this.yamlDirty) {
      return;
    }

    const yaml = this.yaml,
      version = this.version,
      expected = this.yamlRevision;

    return this.run(async (epoch) => {
      const result = await this.ws("save", {
        program: yaml,
        expected_revision: expected,
      });

      if (epoch !== this.epoch) {
        return;
      }

      if (!result.valid) {
        return this.showIssues(result);
      }

      this.adopt({ ...this.document, ...result, needs_apply: false });
      this.yamlSaved = yaml;
      this.yamlRevision = result.revision;
      this.issues = [];

      if (version === this.version) {
        this.draft = copy(result.program);
        this.dirty = false;
        this.version++;
        this.validatedVersion = this.version;
        this.openRunCondition();
      }

      this.flush();
    });
  }

  exportYaml() {
    if (this.yamlDirty || this.busy) {
      return;
    }

    const current = this.document;
    const recoveryYaml = current?.recovery_yaml;

    if (current && recoveryYaml !== null && recoveryYaml !== undefined) {
      this.yaml = this.yamlSaved = recoveryYaml;
      this.yamlRevision = current.revision;
      this.flush();

      return;
    }

    const yaml = this.yaml,
      revision = this.revision,
      version = this.version;

    return this.run(async (epoch) => {
      const result = await this.ws("export", { program: copy(this.draft) });

      if (epoch !== this.epoch) {
        return;
      }

      this.showIssues(result);

      if (
        !result.valid ||
        this.yaml !== yaml ||
        this.revision !== revision ||
        this.version !== version
      ) {
        return;
      }

      this.yaml = result.yaml;
      this.yamlSaved = result.yaml;
      this.yamlRevision = revision;
    });
  }
}

function isRevisionConflict(cause: unknown) {
  return (
    isObject(cause) &&
    cause !== null &&
    "code" in cause &&
    cause.code === "revision_conflict"
  );
}

function editorField(tail: Path, form: Pick<StepForm, "kind">): string {
  if (
    form.kind === "custom" &&
    ["actions", "action", "entities", "data"].includes(String(tail[0]))
  ) {
    return "customYaml";
  }

  const has = (key: string) => tail.includes(key),
    head = tail[0];

  if (["name", "days", "entities", "data"].includes(String(head))) {
    return String(head);
  }

  if (head === "action") {
    return form.kind === "service" ? "service" : "kind";
  }

  if (head === "timing") {
    for (const [field, key] of [
      ["latest_at", "latestAt"],
      ["only_before", "onlyBefore"],
    ]) {
      if (has(field)) {
        let boundaryField = "anchor";

        if (has("absolute_time")) {
          boundaryField = "start";
        } else if (has("start_offset")) {
          boundaryField = "startOffset";
        }

        return `${key}.${boundaryField}`;
      }
    }

    if (has("absolute_time")) {
      return has("end") ? "end" : "start";
    }

    if (has("start_offset")) {
      return "startOffset";
    }

    return has("end_offset") ? "endOffset" : "anchor";
  }

  return "name";
}

function randomEditorField(tail: Path, form: RandomForm): string {
  const head = tail[0];

  if (head === "start" || head === "end") {
    if (tail[1] === "duration") {
      return `${head}.${tail[2] === "max" ? "maxDuration" : "minDuration"}`;
    }

    if (tail.length === 1) {
      let field = "anchor";

      if (form[head].mode === "absolute") {
        field = "start";
      } else if (form[head].mode === "duration") {
        field = "minDuration";
      }

      return `${head}.${field}`;
    }

    return `${head}.${editorField(["timing", ...tail.slice(1)], form.on)}`;
  }

  if (head === "on" || head === "off") {
    return `${head}.${editorField(tail.slice(1), form[head])}`;
  }

  if (head === "count") {
    return tail[1] === "max" ? "maxCount" : "minCount";
  }

  return (
    lookup(
      {
        min_duration: "minDuration",
        max_duration: "maxDuration",
        days: "days",
      },
      String(head),
    ) || "name"
  );
}

if (!customElements.get("occupied-panel")) {
  customElements.define("occupied-panel", OccupiedPanel);
}

export { hasProgram } from "./lib/panel-state.js";

export type { LoadedOccupiedPanel } from "./lib/panel-state.js";
