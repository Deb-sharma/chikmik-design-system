import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

export type KpiTileState = "ready" | "loading" | "empty" | "error";

/**
 * Labelled metric tile. Hosts pass the value. The element never fetches.
 */
@customElement("chikmik-kpi-tile")
export class ChikmikKpiTile extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--chikmik-card-bg);
      border: 1px solid var(--chikmik-card-border);
      border-radius: var(--chikmik-card-radius);
      padding: var(--chikmik-space-md);
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
    }

    .label {
      color: var(--chikmik-color-text-secondary);
    }

    .value {
      font-size: var(--chikmik-font-size-title);
      margin: 0;
    }
  `;

  @property()
  label = "";

  @property()
  value = "";

  @property()
  state: KpiTileState = "ready";

  @property()
  errorMessage = "";

  #status(): string {
    if (this.state === "loading") return "Loading metric";
    if (this.state === "error") return this.errorMessage || "Metric unavailable";
    if (this.state === "empty" || this.value === "") return "No metric";
    return "";
  }

  protected render() {
    const status = this.#status();
    return html`
      <div class="label">${this.label}</div>
      ${status ? html`<p>${status}</p>` : html`<p class="value">${this.value}</p>`}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-kpi-tile": ChikmikKpiTile;
  }
}
