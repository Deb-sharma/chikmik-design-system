import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

/**
 * Host-provided text. Renders the value as text, never as markup.
 */
@customElement("chikmik-text")
export class ChikmikText extends LitElement {
  static styles = css`
    :host {
      display: block;
      color: var(--chikmik-color-text-primary);
      font-family: var(--chikmik-font-family-body);
      font-size: var(--chikmik-font-size-body);
    }

    p {
      margin: 0;
    }
  `;

  @property()
  text = "";

  protected render() {
    return html`<p>${this.text}</p>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-text": ChikmikText;
  }
}
