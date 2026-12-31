import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Vertical layout. Hosts place children in the default slot.
 */
@customElement("chikmik-column")
export class ChikmikColumn extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--chikmik-space-md);
      container-type: inline-size;
      font-family: var(--chikmik-font-family-body);
    }
  `;

  protected render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-column": ChikmikColumn;
  }
}
