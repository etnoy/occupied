import { isObject } from "./value-guards.js";
import type { JsonValue } from "../types.js";
import type { Catalog } from "../types.js";

type ServiceDescription = Catalog["services"][string][string];

export function serviceOptions(
  catalog: Catalog,
  entities: Array<string>,
  current = "",
) {
  const values = new Set([
    "homeassistant.turn_on",
    "homeassistant.turn_off",
    "homeassistant.toggle",
  ]);

  for (const [domain, services] of Object.entries(catalog.services)) {
    for (const [service, description] of Object.entries(services)) {
      const target = description.target?.entity;

      if (!target) {
        continue;
      }

      const filters = Array.isArray(target) ? target : [target];

      if (
        entities.every((entity) =>
          filters.some((filter) => {
            const domains = filter.domain;

            return (
              !domains ||
              (Array.isArray(domains) ? domains : [domains]).includes(
                entity.split(".", 1)[0],
              )
            );
          }),
        )
      ) {
        values.add(`${domain}.${service}`);
      }
    }
  }

  if (current) {
    values.add(current);
  }

  return [...values]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => {
      const [domain, service] = value.split(".", 2);
      const name = catalog.services[domain]?.[service]?.name;

      return { value, label: name ? `${value} — ${name}` : value };
    });
}

export function serviceExample(
  description?: ServiceDescription,
): Record<string, JsonValue> {
  return Object.fromEntries(
    Object.entries(description?.fields || {}).flatMap(([key, field]) =>
      field.required && field.example !== undefined
        ? [[key, structuredClone(field.example)] as const]
        : [],
    ),
  );
}

export function emptyServiceData(data: string): boolean {
  try {
    const value: unknown = JSON.parse(data);

    return (
      value !== null &&
      isObject(value) &&
      !Array.isArray(value) &&
      Object.keys(value).length === 0
    );
  } catch {
    return false;
  }
}
