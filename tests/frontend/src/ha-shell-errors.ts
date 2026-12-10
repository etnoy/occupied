export function expectedHaShellError(
  error: Error,
  panelStarted: boolean,
): boolean {
  const stack = error.stack ?? "";
  const fromHaShell = !stack.includes("/occupied_static/");

  const skippedTransition =
    error.name === "AbortError" &&
    error.message === "Transition was skipped. New ViewTransition started";

  const themeBeforeConfig =
    error.name === "TypeError" &&
    error.message ===
      "Cannot read properties of null (reading 'recovery_mode')" &&
    stack.includes("._applyTheme (http://127.0.0.1:18123/frontend_latest/") &&
    fromHaShell;

  const setupToast =
    !panelStarted &&
    error.name === "InvalidStateError" &&
    error.message ===
      "Failed to execute 'showPopover' on 'HTMLElement': Invalid on disconnected popover elements." &&
    stack.includes(
      "._showToastPopover (http://127.0.0.1:18123/frontend_latest/",
    ) &&
    fromHaShell;

  return skippedTransition || themeBeforeConfig || setupToast;
}
