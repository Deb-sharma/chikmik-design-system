/**
 * Shared form-association helpers for Chikmik inputs.
 */
export function setRequiredValidity(
  internals: ElementInternals,
  missing: boolean,
  message: string,
  anchor?: HTMLElement | null,
): void {
  if (missing) {
    if (anchor) internals.setValidity({ valueMissing: true }, message, anchor);
    else internals.setValidity({ valueMissing: true }, message);
    return;
  }
  internals.setValidity({});
}
