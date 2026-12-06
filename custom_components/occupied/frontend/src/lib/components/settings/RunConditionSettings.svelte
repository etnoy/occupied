<script lang="ts">
  import { isString } from "../../utils/value-guards.js";

  import type { LoadedOccupiedPanel } from "../../../occupied-panel.js";
  import { properties } from "../../actions/dom.js";
  import {
    managedOffEntities,
    runConditionStateOptions,
  } from "../../models/run-condition.js";
  import { entityName, isValueChangedEvent } from "../../utils/util.js";
  import type { HaSelector } from "../../types.js";
  import FieldError from "../shared/FieldError.svelte";
  import { Badge } from "kumo-svelte/components/badge";
  import { Button } from "kumo-svelte/components/button";

  let { panel, revision }: { panel: LoadedOccupiedPanel; revision: number } =
    $props();

  let data = $derived.by(() => {
    void revision;

    return {
      t: panel.t,
      form: panel.runConditionForm,
      errors: panel.runConditionErrors,
      snapshot: panel.runtimeSnapshot,
      managedExtras: managedOffEntities(
        panel.draft,
        panel.runConditionForm?.offEntities ?? [],
      ),
    };
  });

  let { t, form, errors, snapshot, managedExtras } = $derived(data);

  let current = $derived(
    panel.catalog.entities.find((item) => item.entity_id === form?.entityId),
  );

  let now = $state(Date.now());

  let deadline = $derived(snapshot.run_condition?.activation_deadline);

  let remaining = $derived(
    deadline ? Math.max(0, Math.ceil((Date.parse(deadline) - now) / 1000)) : 0,
  );

  $effect(() => {
    if (panel.runConditionForm) {
      return;
    }

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        panel.openRunCondition();
      }
    });

    return () => {
      cancelled = true;
    };
  });

  $effect(() => {
    if (!deadline) {
      return;
    }

    const timer = setInterval(() => {
      now = Date.now();
    }, 1000);

    return () => clearInterval(timer);
  });
</script>

{#if form}
  <section
    class="settings-card"
    class:entity-conflict={managedExtras.length > 0 && form.enabled}
  >
    <div class="settings-heading">
      <h2>{t("run_condition")}</h2>
      {#if snapshot.run_condition && snapshot.reason}
        <Badge
          appearance="dot"
          variant={snapshot.run_condition.matches ? "success" : "neutral"}
        >
          {snapshot.reason}
        </Badge>
      {/if}
    </div>
    <label class="setting-row">
      <span class="setting-text">
        <span class="setting-label">{t("run_condition_enable")}</span>
        <span class="setting-hint">{t("run_condition_hint")}</span>
      </span>
      <input
        type="checkbox"
        class="switch"
        checked={form.enabled}
        disabled={panel.busy || panel.yamlDirty}
        onchange={(event) => {
          form!.enabled = event.currentTarget.checked;
          panel.updateRunCondition();
        }}
      />
    </label>
    {#if form.enabled}
      <fieldset disabled={panel.busy || panel.yamlDirty}>
        <legend class="sr-only">{t("run_condition")}</legend>
        <div class="setting-row">
          <label class="setting-label" for="run-condition-entity">
            {t("run_condition_entity")}
          </label>
          <div class="setting-control">
            <ha-selector
              id="run-condition-entity"
              aria-label={t("run_condition_entity")}
              use:properties={{
                hass: panel._hass,
                selector: { entity: {} },
                value: form.entityId,
                disabled: panel.busy || panel.yamlDirty,
              }}
              onvalue-changed={(event: Event) => {
                if (!isValueChangedEvent(event)) {
                  return;
                }

                form!.entityId = isString(event.detail.value)
                  ? event.detail.value
                  : "";
                panel.updateRunCondition();
              }}
            ></ha-selector>
            <FieldError
              {t}
              {errors}
              key="entityId"
              fieldPrefix="run-condition-"
            />
          </div>
        </div>
        <div class="setting-row">
          <label class="setting-label" for="run-condition-states">
            {t("run_condition_states")}
          </label>
          <div class="setting-control">
            <ha-selector
              id="run-condition-states"
              aria-label={t("run_condition_states")}
              use:properties={{
                hass: panel._hass,
                selector: {
                  select: {
                    multiple: true,
                    custom_value: true,
                    options: runConditionStateOptions(
                      form.entityId,
                      form.states,
                      current?.state,
                    ),
                  },
                },
                value: form.states,
                disabled: panel.busy || panel.yamlDirty,
              }}
              onvalue-changed={(event: Event) => {
                if (!(
                  isValueChangedEvent(event) &&
                  Array.isArray(event.detail.value)
                )) {
                  return;
                }

                form!.states =
                  /* SAFETY: The multiple-selection control emits an array of selected string values. */ event
                    .detail.value as string[];
                panel.updateRunCondition();
              }}
            ></ha-selector>
            <FieldError
              {t}
              {errors}
              key="states"
              fieldPrefix="run-condition-"
            />
          </div>
        </div>
        <label class="setting-row">
          <span class="setting-label">{t("run_condition_enforce")}</span>
          <input
            type="checkbox"
            class="switch"
            checked={form.enforceState}
            onchange={(event) => {
              form!.enforceState = event.currentTarget.checked;
              panel.updateRunCondition();
            }}
          />
        </label>
        {#if form.enforceState}
          <div class="setting-row">
            <label class="setting-label" for="run-condition-delay">
              {t("run_condition_delay")}
            </label>
            <div class="setting-control">
              <input
                class="delay-input"
                id="run-condition-delay"
                type="text"
                value={form.startDelay}
                aria-invalid={!!errors.startDelay}
                oninput={(event) => {
                  form!.startDelay = event.currentTarget.value;
                  panel.updateRunCondition();
                }}
              />
              <FieldError
                {t}
                {errors}
                key="startDelay"
                fieldPrefix="run-condition-"
              />
            </div>
          </div>
          <div class="setting-row setting-row-stacked">
            <p class="setting-label" id="run-condition-offEntities-label">
              {t("run_condition_off_entities")}
            </p>
            <div
              id="run-condition-offEntities"
              role="group"
              aria-labelledby="run-condition-offEntities-label"
            >
              {#each form.offEntities as entity, index (entity)}
                {@const conflict = managedExtras.includes(entity)}
                <div
                  class="off-entity-row"
                  class:entity-conflict={conflict}
                  data-off-entity={entity}
                >
                  <ha-selector
                    aria-label={`${t("entity")}: ${entityName(panel.catalog, entity)}`}
                    aria-invalid={conflict ? "true" : undefined}
                    aria-describedby={conflict
                      ? "off-entities-conflict"
                      : undefined}
                    use:properties={{
                      hass: panel._hass,
                      selector: {
                        entity: {
                          filter: { domain: ["light", "switch"] },
                          exclude_entities: form.offEntities.filter(
                            (id) => id !== entity,
                          ),
                        },
                      },
                      value: entity,
                      disabled: panel.busy || panel.yamlDirty,
                    }}
                    onvalue-changed={(event: Event) => {
                      if (!isValueChangedEvent(event)) {
                        return;
                      }

                      const value = event.detail.value;

                      if (
                        isString(value) &&
                        value &&
                        !form!.offEntities.includes(value)
                      ) {
                        form!.offEntities = form!.offEntities.map((id, i) =>
                          i === index ? value : id,
                        );
                      } else if (!value) {
                        form!.offEntities = form!.offEntities.filter(
                          (id) => id !== entity,
                        );
                      }

                      panel.updateRunCondition();
                    }}
                  ></ha-selector>
                  <button
                    type="button"
                    class="icon-button"
                    title={t("remove_entity")}
                    aria-label={`${t("remove_entity")}: ${entityName(panel.catalog, entity)}`}
                    onclick={() => {
                      form!.offEntities = form!.offEntities.filter(
                        (id) => id !== entity,
                      );
                      panel.updateRunCondition();
                    }}
                  >
                    <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
                  </button>
                </div>
              {/each}
              <ha-selector
                aria-label={t("add_entity")}
                use:properties={{
                  hass: panel._hass,
                  selector: {
                    entity: {
                      filter: { domain: ["light", "switch"] },
                      exclude_entities: form.offEntities,
                    },
                  },
                  value: "",
                  label: t("add_entity"),
                  disabled: panel.busy || panel.yamlDirty,
                }}
                onvalue-changed={(event: Event) => {
                  if (!isValueChangedEvent(event)) {
                    return;
                  }

                  const value = event.detail.value;

                  if (
                    !isString(value) ||
                    !value ||
                    form!.offEntities.includes(value)
                  ) {
                    return;
                  }

                  form!.offEntities = [...form!.offEntities, value];
                  /* SAFETY: This handler is attached to the control whose native element type is asserted here. */ (
                    event.currentTarget as HaSelector
                  ).value = "";
                  panel.updateRunCondition();
                }}
              ></ha-selector>
            </div>
            <FieldError
              {t}
              {errors}
              key="offEntities"
              fieldPrefix="run-condition-"
            />
            {#if managedExtras.length > 0}
              <p
                class="managed-warning"
                id="off-entities-conflict"
                role="alert"
              >
                {t("run_condition_off_entities_warning")}
                {managedExtras.join(", ")}
              </p>
            {/if}
          </div>
        {/if}
      </fieldset>
    {/if}
    {#if panel.yamlDirty}
      <p class="hint">{t("run_condition_yaml_hint")}</p>
    {/if}
    <div class="actions">
      {#if deadline}
        <p>
          {t("run_condition_countdown").replace("{seconds}", () =>
            String(remaining),
          )}
        </p>
      {/if}
      <Button
        variant="ghost"
        disabled={panel.busy || !panel.hasRunConditionChanges}
        onclick={() => panel.openRunCondition()}
      >
        {t("discard_changes")}
      </Button>
      <Button
        variant="primary"
        disabled={panel.busy ||
          panel.stale ||
          panel.yamlDirty ||
          !panel.hasRunConditionChanges}
        onclick={() => panel.saveRunCondition()}
      >
        {t("save_changes")}
      </Button>
    </div>
    {#if snapshot.run_condition && snapshot.reason}
      <p class="sr-only" role="status">{snapshot.reason}</p>
    {/if}
  </section>
{/if}

<style>
  fieldset {
    margin: 0;
    padding: 0;
    border: 0;
  }

  .delay-input {
    width: 8rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--color-kumo-hairline);
  }

  .actions p {
    margin: 0 auto 0 0;
    font-size: 13px;
    color: var(--text-color-kumo-subtle);
  }

  .managed-warning {
    color: var(--text-color-kumo-warning);
  }

  .off-entity-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .off-entity-row ha-selector {
    flex: 1;
    min-width: 0;
  }

  .off-entity-row .icon-button {
    --mdc-icon-size: 18px;
  }

  .off-entity-row.entity-conflict {
    padding: 0.25rem;
    border-radius: 0.5rem;
  }
</style>
