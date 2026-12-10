// Generated from custom_components/occupied/frontend/src/lib/utils/value-guards.ts by pnpm run build. Do not edit.
export function isString(value) {
  return typeof value === "string";
}
export function isNumber(value) {
  return typeof value === "number";
}
export function isBoolean(value) {
  return typeof value === "boolean";
}
export function isObject(value) {
  return value !== null && typeof value === "object";
}
export function isJsonObject(value) {
  return isObject(value) && !Array.isArray(value);
}
export function isFunction(value) {
  return typeof value === "function";
}
