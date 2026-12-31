import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * Surface grouping for one child section.
 */
@customElement("chikmik-card")
export class ChikmikCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--chikmik-card-bg);
      border: 1px solid var(--chikmik-card-border);
      border-radius: var(--chikmik-card-radius);
      padding: var(--chikmik-space-md);
      font-family: var(--chikmik-font-family-body);
    }
  `;

  protected render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-card": ChikmikCard;
  }
}
