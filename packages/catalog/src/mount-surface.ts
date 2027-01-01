import "@chikmik/tokens/css";
import "@chikmik/elements";
import { readSurface } from "./read-surface.js";
import { renderCatalogTree, type CatalogComponent } from "./render.js";
import { validatePayload, type ValidationResult } from "./validator.js";

export type MountSurfaceOptions = {
  theme?: "light" | "dark";
};

/**
 * Loads tokens and elements, then mounts one catalog tree into a host node.
 * An invalid payload is not rendered.
 */
export function mountSurface(
  host: HTMLElement,
  payload: unknown,
  options?: MountSurfaceOptions,
): ValidationResult {
  if (options?.theme === "light" || options?.theme === "dark") {
    host.dataset.theme = options.theme;
  }

  const result = validatePayload(payload);
  host.replaceChildren();
  if (!result.ok) return result;

  const surface = readSurface(payload);
  host.append(
    renderCatalogTree(surface.components as CatalogComponent[], surface.dataModel, "root"),
  );
  return result;
}
