import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { setRequiredValidity } from "./form-association.js";

export type DateRangeChangeDetail = {
  start: string;
  end: string;
};

/**
 * Start and end date control. Hosts can set and read the range through properties.
 */
@customElement("chikmik-date-range")
export class ChikmikDateRange extends LitElement {
  static formAssociated = true;

  static styles = css`
    :host {
      display: inline-flex;
      font-family: var(--chikmik-font-family-body);
      font-size: var(--chikmik-font-size-body);
      color: var(--chikmik-input-fg);
    }

    fieldset {
      border: 0;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      gap: var(--chikmik-space-sm);
    }

    label {
      display: flex;
      flex-direction: column;
      gap: var(--chikmik-space-xs);
    }

    input {
      background: var(--chikmik-input-bg);
      color: var(--chikmik-input-fg);
      border: 1px solid var(--chikmik-input-border);
      border-radius: var(--chikmik-input-radius);
      padding: var(--chikmik-space-xs) var(--chikmik-space-sm);
      font: inherit;
    }

    input:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
    }
  `;

  @property()
  label = "";

  @property()
  name = "";

  @property()
  start = "";

  @property()
  end = "";

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  required = false;

  #internals = this.attachInternals();
  #defaultStart = "";
  #defaultEnd = "";
  #defaultsReady = false;

  protected firstUpdated(): void {
    this.#defaultStart = this.start;
    this.#defaultEnd = this.end;
    this.#defaultsReady = true;
    this.#syncForm();
  }

  protected updated(): void {
    this.#syncForm();
  }

  formResetCallback(): void {
    this.start = this.#defaultsReady ? this.#defaultStart : "";
    this.end = this.#defaultsReady ? this.#defaultEnd : "";
    this.#syncForm();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  #syncForm(): void {
    this.#internals.setFormValue(`${this.start}/${this.end}`);
    const missing = this.required && (!this.start || !this.end);
    const input = this.renderRoot.querySelector("input");
    setRequiredValidity(this.#internals, missing, `${this.label || "Field"} is required`, input);
  }

  #emit(): void {
    this.dispatchEvent(
      new CustomEvent<DateRangeChangeDetail>("change", {
        detail: { start: this.start, end: this.end },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #onStart(event: Event): void {
    this.start = (event.target as HTMLInputElement).value;
    this.#emit();
  }

  #onEnd(event: Event): void {
    this.end = (event.target as HTMLInputElement).value;
    this.#emit();
  }

  protected render() {
    return html`
      <fieldset>
        <legend>${this.label}</legend>
        <label>
          <span>Start</span>
          <input
            type="date"
            .value=${this.start}
            ?disabled=${this.disabled}
            @input=${this.#onStart}
            @change=${this.#onStart}
          />
        </label>
        <label>
          <span>End</span>
          <input
            type="date"
            .value=${this.end}
            ?disabled=${this.disabled}
            @input=${this.#onEnd}
            @change=${this.#onEnd}
          />
        </label>
      </fieldset>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-date-range": ChikmikDateRange;
  }
}
