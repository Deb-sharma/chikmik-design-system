import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { setRequiredValidity } from "./form-association.js";

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectChangeDetail = {
  value: string;
};

/**
 * Labelled single-choice control. Hosts set options and value through properties.
 */
@customElement("chikmik-select")
export class ChikmikSelect extends LitElement {
  static formAssociated = true;

  static styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--chikmik-space-xs);
      font-family: var(--chikmik-font-family-body);
      font-size: var(--chikmik-font-size-body);
      color: var(--chikmik-input-fg);
    }

    label {
      display: flex;
      flex-direction: column;
      gap: var(--chikmik-space-xs);
    }

    select {
      background: var(--chikmik-input-bg);
      color: var(--chikmik-input-fg);
      border: 1px solid var(--chikmik-input-border);
      border-radius: var(--chikmik-input-radius);
      padding: var(--chikmik-space-xs) var(--chikmik-space-sm);
      font: inherit;
    }

    select:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
    }
  `;

  @property()
  label = "";

  @property()
  name = "";

  @property()
  value = "";

  @property({ attribute: false })
  options: SelectOption[] = [];

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  required = false;

  #internals = this.attachInternals();
  #defaultValue = "";
  #defaultsReady = false;

  protected firstUpdated(): void {
    this.#defaultValue = this.value;
    this.#defaultsReady = true;
    this.#syncForm();
  }

  protected updated(): void {
    this.#syncForm();
    const select = this.renderRoot.querySelector("select");
    if (select && select.value !== this.value) select.value = this.value;
  }

  formResetCallback(): void {
    this.value = this.#defaultsReady ? this.#defaultValue : "";
    this.#syncForm();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  #syncForm(): void {
    this.#internals.setFormValue(this.value);
    const missing = this.required && this.value === "";
    const select = this.renderRoot.querySelector("select");
    setRequiredValidity(this.#internals, missing, `${this.label || "Field"} is required`, select);
  }

  #onChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.value = select.value;
    this.#syncForm();
    this.dispatchEvent(
      new CustomEvent<SelectChangeDetail>("change", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`
      <label>
        <span>${this.label}</span>
        <select
          name=${this.name}
          .value=${this.value}
          ?disabled=${this.disabled}
          ?required=${this.required}
          @change=${this.#onChange}
        >
          ${this.options.map(
            (option) => html`<option value=${option.value}>${option.label}</option>`,
          )}
        </select>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-select": ChikmikSelect;
  }
}
