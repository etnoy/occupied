<script lang="ts">
  import { isString } from "../../utils/value-guards.js";

  import type { LoadedOccupiedPanel } from "../../../occupied-panel.js";

  import { properties } from "../../actions/dom.js";
  import { download, isValueChangedEvent } from "../../utils/util.js";
  import RunConditionSettings from "./RunConditionSettings.svelte";
  import { Badge } from "kumo-svelte/components/badge";
  import { Button } from "kumo-svelte/components/button";

  let { panel, revision }: { panel: LoadedOccupiedPanel; revision: number } =
    $props();

  let data = $derived.by(() => {
    void revision;

    return { t: panel.t };
  });

  let { t } = $derived(data);
  let yamlDirty = $derived(panel.yamlDirty);

  let autoExportStarted = false;

  $effect(() => {
    void revision;

    if (autoExportStarted || panel.busy) {
      return;
    }

    // Export flushes controller updates synchronously. Start it after this
    // render batch, and cancel if the view disappears or becomes busy first.
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) {
        return;
      }

      autoExportStarted = true;
      void panel.exportYaml();
    });

    return () => {
      cancelled = true;
    };
  });
</script>

{#if !panel.recovering}
  <RunConditionSettings {panel} {revision} />
{/if}
<section class="yaml-panel" class:has-changes={yamlDirty}>
  <div class="settings-heading">
    <h2>{t("yaml")}</h2>
    {#if yamlDirty}
      <Badge variant="warning">{t("changes")}</Badge>
    {/if}
  </div>
  <p class="hint yaml-hint">
    {t("yaml_editor_hint")}
  </p>
  <input
    type="file"
    accept=".yaml,.yml,.json"
    aria-label={t("choose_configuration_file")}
    onchange={async (event: Event) => {
      const file =
        /* SAFETY: This handler is attached to the control whose native element type is asserted here. */ (
          event.currentTarget as HTMLInputElement
        ).files?.[0];

      if (!file) {
        return;
      }

      const epoch = panel.epoch;
      const yaml = await file.text();

      if (epoch !== panel.epoch) {
        return;
      }

      panel.yaml = yaml;
      panel.flush();
    }}
  />
  <ha-code-editor
    role="group"
    aria-label={t("occupied_yaml")}
    dir="ltr"
    use:properties={{ mode: "yaml", value: panel.yaml, linewrap: true }}
    onvalue-changed={(event: Event) => {
      if (!isValueChangedEvent(event) || !isString(event.detail.value)) {
        return;
      }

      panel.yaml = event.detail.value;
      panel.flush();
    }}
  ></ha-code-editor>
  <div class="yaml-actions">
    <Button
      variant="outline"
      disabled={panel.busy || !panel.yaml}
      onclick={() => download("occupied.yaml", panel.yaml, "text/yaml")}
    >
      {t("download")}
    </Button>
    <span class="spacer"></span>
    {#if panel.recovering}
      <Button
        variant="secondary-destructive"
        disabled={panel.busy || panel.stale}
        onclick={() => panel.discardRecovery()}
      >
        {t("discard_preserved_program")}
      </Button>
    {/if}
    <Button
      variant="ghost"
      disabled={panel.busy || !yamlDirty}
      onclick={() => panel.discardYaml()}
    >
      {t("discard_changes")}
    </Button>
    <Button
      variant="primary"
      disabled={panel.busy ||
        panel.stale ||
        panel.document.source === "file" ||
        !yamlDirty ||
        !panel.yaml ||
        panel.hasRunConditionChanges}
      onclick={() => panel.saveYaml()}
    >
      {t("save_changes")}
    </Button>
  </div>
</section>

<style>
  .yaml-hint {
    max-width: 68ch;
    margin: 0 0 1rem;
    font-size: 13px;
  }

  .yaml-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .yaml-actions .spacer {
    flex: 1;
  }

  ha-code-editor {
    display: block;
    width: 100%;
    margin: 0.75rem 0 0;
    overflow: hidden;
    border-radius: 0.5rem;
    box-shadow: 0 0 0 1px var(--color-kumo-line);
    --code-mirror-height: 420px;
    --code-mirror-max-height: 60vh;
  }

  section.yaml-panel.has-changes {
    box-shadow:
      0 0 0 1px var(--color-kumo-warning),
      0 1px 2px rgb(0 0 0 / 4%);
  }
</style>
