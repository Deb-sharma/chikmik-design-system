import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Horizontal layout. Hosts place children in the default slot.
 */
@customElement("chikmik-row")
export class ChikmikRow extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: var(--chikmik-space-sm);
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
    "chikmik-row": ChikmikRow;
  }
}
