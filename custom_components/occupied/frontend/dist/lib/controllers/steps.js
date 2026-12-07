// Generated from custom_components/occupied/frontend/src/lib/controllers/steps.ts by pnpm run build. Do not edit.
import {
  dependentNames,
  stepEditor,
  stepEntries,
} from "../models/step-model.js";
import { copy, removeStep } from "../models/model.js";
import { focusEditor } from "./step-editor-controller.js";
import { editableEntityMapping } from "../utils/entity-settings.js";
import { timingOrder } from "../utils/timing-order.js";
export async function deleteStep(panel, id) {
  if (
    !panel.document ||
    panel.busy ||
    panel.stale ||
    dependentNames(panel.draft, id).length > 0
  ) {
    return false;
  }
  const entry = stepEntries(panel.draft, panel.catalog, panel.t).find(
    (step) => step.id === id,
  );
  if (!entry) {
    return true;
  }
  const candidate = copy(panel.draft);
  removeStep(candidate, entry.path);
  if (panel.document.source === "file") {
    panel.selectedStep = null;
    panel.stepEditor = null;
    panel.change([], candidate, true);
    return true;
  }
  if (await panel.save(candidate)) {
    panel.selectedStep = null;
    panel.stepEditor = null;
    return true;
  }
  return false;
}
export function startStep(panel, { entry, parent } = {}) {
  if (panel.activeEditor) {
    panel.requestStepExit(() => startStep(panel, { entry, parent }));
    return;
  }
  showStep(panel, { entry, parent });
}
function showStep(panel, { entry, parent } = {}) {
  panel.stepEditor = stepEditor(panel.draft, { entry, parent });
  panel.tab = "steps";
  panel.error = "";
  panel.issues = [];
  panel.renderView();
  focusEditor(panel);
  if (entry) {
    scrollStepEditorIntoView(panel, entry.id);
  }
}
function scrollStepEditorIntoView(panel, id) {
  panel.shadowRoot
    .getElementById(`step-editor-${id}`)
    ?.querySelector(".step-editor")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
export function openStep(panel, entry) {
  if (panel.busy) {
    return;
  }
  if (panel.stepEditor?.id === entry.id) {
    panel.requestStepExit(() => {
      panel.selectedStep = null;
      panel.shadowRoot.getElementById(`step-card-${entry.id}`)?.focus();
    });
    return;
  }
  if (panel.activeEditor) {
    panel.requestStepExit(() => openStep(panel, entry));
    return;
  }
  showEntry(panel, entry);
}
function showEntry(panel, entry) {
  showStep(panel, { entry });
}
export function actionSummary(entry, t) {
  const mapping = editableEntityMapping(entry);
  if (mapping) {
    return t(mapping.action);
  }
  if (entry.actions || entry.action === "set_state") {
    return `${t("custom_yaml")} · ${entry.actions?.length || 1} ${t("actions")}`;
  }
  if (entry.action === "scene.turn_on") {
    return t("activate_scene");
  }
  if (entry.action === "turn_on" || entry.action === "turn_off") {
    return t(entry.action === "turn_off" ? "turn_off" : "turn_on");
  }
  return entry.action;
}
export function stepTree(entries, sources = [], relatedEntries = []) {
  const sortedEntries = [...entries].sort(
    timingOrder([...entries, ...relatedEntries], sources),
  );
  const seen = new Set(),
    ordered = [];
  const parentId = (entry) => {
    const relative = (entry.timing || entry.start)?.relative_to;
    return (
      relative?.step ||
      (relative?.random ? `random:${relative.random}` : undefined)
    );
  };
  const append = (entry, branches) => {
    if (seen.has(entry.id)) {
      return;
    }
    seen.add(entry.id);
    ordered.push({ entry, depth: branches.length, branches });
    const children = sortedEntries.filter(
      (child) => parentId(child) === entry.id && !seen.has(child.id),
    );
    for (const [index, child] of children.entries()) {
      append(child, [...branches, index < children.length - 1]);
    }
  };
  const isRoot = (entry) =>
    !parentId(entry) ||
    entries.every((parent) => parent.id !== parentId(entry));
  for (const step of sortedEntries) {
    if (isRoot(step)) {
      append(step, []);
    }
  }
  for (const step of sortedEntries) {
    append(step, []);
  }
  return ordered;
}
