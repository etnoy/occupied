import { isObject } from "./value-guards.js";
import type {
  Action,
  ActionForm,
  Catalog,
  WebSocketResponses,
  WebSocketMessage,
} from "../types.js";
import type { OccupiedPanel } from "../../occupied-panel.js";
import { entityName } from "./util.js";
import {
  editableEntityMapping,
  entitySettingsData,
} from "./entity-settings.js";

export function actionTargets(source?: Action): Array<string> {
  if (!source) {
    return [];
  }

  if (source.actions) {
    return [
      ...new Set(source.actions.flatMap((action) => actionTargets(action))),
    ];
  }

  return Array.isArray(source.entities)
    ? source.entities
    : Object.keys(source.entities || {});
}

export function actionTargetSummary(
  source: Action,
  catalog?: Pick<Catalog, "entities">,
): string {
  const targets = actionTargets(source);
  const first = catalog ? entityName(catalog, targets[0]) : targets[0];
  const remaining = targets.length > 1 ? ` +${targets.length - 1}` : "";

  return `${first}${remaining}`;
}

export function actionYaml(
  value: Action | ActionForm | Array<Action> | import("../types.js").JsonValue,
  level = 0,
): string {
  const pad = "  ".repeat(level);

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }

    return value
      .map((item) => {
        const lines = actionYaml(item, level + 1).split("\n");

        return `${pad}- ${lines[0].trimStart()}${lines.length > 1 ? "\n" + lines.slice(1).join("\n") : ""}`;
      })
      .join("\n");
  }

  if (value !== null && isObject(value)) {
    return Object.entries(value)
      .map(([key, item]) => {
        const scalar =
          item === null ||
          !isObject(item) ||
          (!Array.isArray(item) && Object.keys(item).length === 0) ||
          (Array.isArray(item) && item.length === 0);

        const name =
          /^[a-z_][a-z0-9_.]*$/.test(key) &&
          ![
            "on",
            "off",
            "yes",
            "no",
            "y",
            "n",
            "true",
            "false",
            "null",
          ].includes(key)
            ? key
            : JSON.stringify(key);

        return scalar
          ? `${pad}${name}: ${JSON.stringify(item)}`
          : `${pad}${name}:\n${actionYaml(item, level + 1)}`;
      })
      .join("\n");
  }

  return JSON.stringify(value);
}

export function mappedControl(form: ActionForm): Action {
  return {
    action: "set_state",
    ...(form.stagger && { stagger: { ...form.stagger } }),
    entities: Object.fromEntries(
      form.entities.map((entity) => [
        entity,
        {
          state: form.action === "turn_off" ? "off" : "on",
          ...entitySettingsData(form, entity),
        },
      ]),
    ),
  };
}

export function simpleMapping(source: Action): Action | undefined {
  if (source.action !== "set_state" || Array.isArray(source.entities)) {
    return source;
  }

  return editableEntityMapping(source) ? source : undefined;
}

export async function prepareCustomAction(
  panel: {
    version: number;
    activeEditor: object | null;
    t: OccupiedPanel["t"];
    ws(
      command: "action_yaml",
      data: WebSocketMessage,
    ): Promise<WebSocketResponses["action_yaml"]>;
  },
  form: ActionForm,
): Promise<boolean> {
  if (form.kind !== "custom") {
    return true;
  }

  const text = form.customYaml || "";
  const version = panel.version;
  const editor = panel.activeEditor;
  const result = await panel.ws("action_yaml", { yaml: text });

  if (
    form.customYaml !== text ||
    panel.version !== version ||
    panel.activeEditor !== editor
  ) {
    throw new Error("submit_newer_edits_hint");
  }

  if (!result.valid) {
    throw new Error(
      result.issues
        .map(
          (issue) =>
            `${issue.line ? `${panel.t("issue_line").replace("{line}", () => String(issue.line))}: ` : ""}${issue.path || ""}: ${issue.message}`,
        )
        .join("\n"),
    );
  }

  form.customActions = result.actions;
  form.customAccepted = text;

  return true;
}

export const customExample = actionYaml({
  action: "set_state",
  entities: { "light.example": { state: "on", brightness: 128 } },
});
