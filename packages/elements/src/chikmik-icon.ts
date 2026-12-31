import { LitElement, css, html, svg } from "lit";
import { customElement, property } from "lit/decorators.js";
import { iconShapes, type IconShape } from "./icons.js";

/**
 * Named icon from the vendored Lucide subset. Unknown names render nothing.
 */
@customElement("chikmik-icon")
export class ChikmikIcon extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      color: var(--chikmik-color-text-primary);
    }

    :host([size="sm"]) svg {
      width: var(--chikmik-space-md);
      height: var(--chikmik-space-md);
    }

    svg {
      width: var(--chikmik-space-lg);
      height: var(--chikmik-space-lg);
    }
  `;

  @property()
  name = "";

  @property()
  label = "";

  @property({ type: Boolean })
  decorative = false;

  @property({ reflect: true })
  size = "md";

  #shape(shape: IconShape) {
    if (shape.kind === "path") return svg`<path d=${shape.d}></path>`;
    if (shape.kind === "circle") return svg`<circle cx=${shape.cx} cy=${shape.cy} r=${shape.r}></circle>`;
    return svg`<rect x=${shape.x} y=${shape.y} width=${shape.width} height=${shape.height} rx=${shape.rx ?? ""}></rect>`;
  }

  protected render() {
    const shapes = iconShapes[this.name];
    if (!shapes) return html``;
    if (!this.decorative && !this.label) return html``;
    return html`<svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden=${this.decorative ? "true" : "false"}
      role=${this.decorative ? "presentation" : "img"}
      aria-label=${this.decorative ? "" : this.label}
    >
      ${shapes.map((shape) => this.#shape(shape))}
    </svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-icon": ChikmikIcon;
  }
}
