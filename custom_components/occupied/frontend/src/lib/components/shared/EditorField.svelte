<script lang="ts">
  import type { Snippet } from "svelte";
  import type { LoadedOccupiedPanel } from "../../../occupied-panel.js";
  import type { HaSelector, EditorContext } from "../../types.js";
  import { isValueChangedEvent } from "../../utils/util.js";
  import { focusEditor } from "../../controllers/step-editor-controller.js";
  import { properties, validity } from "../../actions/dom.js";
  import FieldError from "./FieldError.svelte";

  interface FieldOptions {
    type?: string;
    optional?: boolean;
    choices?: Array<[string, string]>;
    multiline?: boolean;
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
    render?: boolean;
    hideLabel?: boolean;
    externalLabel?: boolean;
  }

  let {
    panel,
    context,
    key,
    label,
    accessibleLabel = label,
    value,
    update,
    options = {},
    trailing,
  }: {
    panel: LoadedOccupiedPanel;
    context: EditorContext;
    key: string;
    label: string;
    accessibleLabel?: string;
    value: string | number;
    update: (value: string) => void;
    options?: FieldOptions;
    trailing?: Snippet;
  } = $props();

  let { editor, t, changed } = $derived(context);
  let fieldPrefix = $derived(context.fieldPrefix || "");
  let field = $derived(`${fieldPrefix}${key}`);
  let id = $derived(`step-${field}`);
  let invalid = $derived(editor.errors[key] ? true : undefined);

  let described = $derived(
    editor.errors[key] ? `step-error-${field}` : undefined,
  );

  let nativeTime = $derived(options.type === "time");

  function input(event: Event) {
    // SAFETY: This handler is attached to the control whose native element type is asserted here.
    const control = event.currentTarget as
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HaSelector;

    if (nativeTime) {
      if (!isValueChangedEvent(event)) {
        return;
      }

      // Older HA time selectors emit an initial value with zero seconds.
      // Opening an unchanged editor must not turn that formatting into an edit.
      const next = String(event.detail.value || "");

      if (
        next.replace(/^(\d{2}:\d{2}):00$/, "$1") ===
        String(value).replace(/^(\d{2}:\d{2}):00$/, "$1")
      ) {
        return;
      }

      control.value = event.detail.value || "";
    }

    update(String(control.value ?? ""));
    changed(key);

    // Restore the displayed choice when a guarded conversion was canceled.
    // Fields with choices render as a select.
    if (!nativeTime && options.choices) {
      control.value = String(value);
    }

    if (options.render) {
      focusEditor(panel, field);
    }
  }
</script>

<div class="field">
  {#if (!nativeTime || options.externalLabel) && !options.hideLabel}
    <div class={trailing ? "field-label-row" : ""}>
      <label for={id}>{t(label)}</label>
      {@render trailing?.()}
    </div>
  {/if}
  {#if nativeTime}
    <!-- HA provides keyboard interaction inside its custom element. -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <ha-selector
      {id}
      data-builder-field={field}
      aria-label={t(accessibleLabel)}
      aria-invalid={invalid}
      aria-describedby={described}
      tabindex="0"
      use:properties={{
        hass: panel._hass,
        selector: { time: {} },
        label:
          options.hideLabel || options.externalLabel ? undefined : t(label),
        required: !options.optional,
        value: value || undefined,
      }}
      onvalue-changed={input}
    ></ha-selector>
  {:else if options.choices}
    <select
      {id}
      data-builder-field={field}
      aria-label={options.hideLabel ? t(label) : undefined}
      aria-invalid={invalid}
      aria-describedby={described}
      value={String(value)}
      onchange={input}
    >
      {#each options.choices as [v, name] (v)}
        <option value={v}>{t(name)}</option>
      {/each}
    </select>
  {:else if options.multiline}
    <textarea
      {id}
      data-builder-field={field}
      aria-label={options.hideLabel ? t(label) : undefined}
      aria-invalid={invalid}
      aria-describedby={described}
      value={String(value)}
      oninput={input}></textarea>
  {:else}
    <input
      {id}
      data-builder-field={field}
      type={options.type || "text"}
      aria-label={options.hideLabel ? t(label) : undefined}
      aria-invalid={invalid}
      aria-describedby={described}
      min={options.min}
      max={options.max}
      step={options.step}
      placeholder={options.placeholder}
      value={String(value)}
      oninput={input}
      use:validity={["startOffset", "endOffset"].includes(key)
        ? t(editor.errors[key] || "")
        : ""}
    />
  {/if}
  <FieldError {t} {key} {fieldPrefix} errors={{ ...editor.errors }} />
</div>
