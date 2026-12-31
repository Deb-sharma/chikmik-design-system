import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

export type AlertStatus = "info" | "success" | "warning" | "danger";

/**
 * Status message. Status is shown as text as well as colour.
 */
@customElement("chikmik-alert")
export class ChikmikAlert extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
    }

    .alert {
      border: 1px solid var(--chikmik-color-border-default);
      border-left-width: var(--chikmik-space-xs);
      padding: var(--chikmik-space-sm);
    }

    .info { border-left-color: var(--chikmik-color-status-info); }
    .success { border-left-color: var(--chikmik-color-status-success); }
    .warning { border-left-color: var(--chikmik-color-status-warning); }
    .danger { border-left-color: var(--chikmik-color-status-danger); }
  `;

  @property()
  status: AlertStatus = "info";

  @property()
  message = "";

  protected render() {
    return html`<div class="alert ${this.status}" role="status">
      <strong>${this.status}</strong>
      <span>${this.message}</span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-alert": ChikmikAlert;
  }
}
