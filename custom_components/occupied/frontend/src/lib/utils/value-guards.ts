import type { JsonValue } from "../types.js";

export function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number";
}

export function isBoolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

export function isObject(value: unknown): value is object {
  return value !== null && typeof value === "object";
}

export function isJsonObject(
  value: unknown,
): value is Record<string, JsonValue> {
  return isObject(value) && !Array.isArray(value);
}

export function isFunction(
  value: unknown,
): value is (...args: Array<never>) => void {
  return typeof value === "function";
}
