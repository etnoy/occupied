<script lang="ts">
  import type { LoadedOccupiedPanel } from "../../../occupied-panel.js";

  import { stepEntries } from "../../models/step-model.js";
  import StepActions from "./StepActions.svelte";
  import EditorField from "../shared/EditorField.svelte";
  import FieldError from "../shared/FieldError.svelte";

  import TimingEditor from "../shared/TimingEditor.svelte";
  import ActionEditor from "../shared/ActionEditor.svelte";
  import { createStepEditorContext } from "../../controllers/step-editor-controller.js";
  import { Button } from "kumo-svelte/components/button";

  let { panel, revision }: { panel: LoadedOccupiedPanel; revision: number } =
    $props();

  let context = $derived.by(() => {
    void revision;

    return createStepEditorContext(panel);
  });

  let { editor, form, t, editing, submit, cancel } = $derived(context);
</script>

<section
  class="step-editor"
  class:entity-conflict={panel
    .offEntityConflicts()
    .some(
      (issue) =>
        issue.model_path?.[0] === "steps" && issue.model_path[1] === editor.id,
    )}
>
  <div class="step-name-editor">
    <EditorField
      {panel}
      {context}
      key="name"
      label="step_name"
      value={form.name}
      update={(value) => (form.name = value)}
      options={{
        hideLabel: true,
        placeholder: editing ? undefined : t("optional_title"),
      }}
    ></EditorField>
  </div>
  <div class="editor-sections">
    <TimingEditor {panel} {context} />
    <ActionEditor {panel} {context} />
  </div>
  <FieldError {t} key="days" errors={{ ...editor.errors }} />
  <div class="builder-footer">
    <Button variant="ghost" disabled={panel.busy} onclick={cancel}>
      {t("cancel")}
    </Button>
    {#if editing}
      {@const entry = stepEntries(panel.draft, panel.catalog, panel.t).find(
        (item) => item.id === editor.id,
      )}
      {#if entry}
        <StepActions {panel} {entry} {context} />{/if}
    {:else}
      <StepActions {panel} {context} />
    {/if}
    <Button
      variant="primary"
      data-step-submit
      disabled={panel.busy || panel.stale}
      onclick={submit}
    >
      {t("save_step")}
    </Button>
  </div>
</section>
