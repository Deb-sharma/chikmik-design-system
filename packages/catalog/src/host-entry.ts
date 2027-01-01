/**
 * Node-safe host entry. This module imports no browser code.
 */
export { readSurface } from "./read-surface.js";
export { catalogPrompt } from "./catalog-prompt.js";
export { normalizePayload } from "./normalize-payload.js";
export {
  validatePayload,
  type ValidationError,
  type ValidationResult,
} from "./validator.js";
export type { HostComponent, HostDataModel, SurfaceRead } from "./host-types.js";
