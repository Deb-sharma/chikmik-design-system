import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { setRequiredValidity } from "./form-association.js";

export type TextFieldType = "text" | "email" | "password" | "search";

export type TextFieldChangeDetail = {
  value: string;
};

const fieldTypes = new Set<TextFieldType>(["text", "email", "password", "search"]);

/**
 * Labelled free-text control. Hosts set value through properties.
 */
@customElement("chikmik-text-field")
export class ChikmikTextField extends LitElement {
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

    :host([invalid]) input,
    input[aria-invalid="true"] {
      border-color: var(--chikmik-color-status-danger);
    }
  `;

  @property()
  label = "";

  @property()
  name = "";

  @property()
  value = "";

  @property()
  type: TextFieldType = "text";

  @property()
  placeholder = "";

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  required = false;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  #internals = this.attachInternals();
  #defaultValue = "";
  #defaultsReady = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.#syncForm();
  }

  protected firstUpdated(): void {
    this.#defaultValue = this.value;
    this.#defaultsReady = true;
    this.#syncForm();
  }

  protected updated(): void {
    this.#syncForm();
  }

  formResetCallback(): void {
    this.value = this.#defaultsReady ? this.#defaultValue : "";
    this.invalid = false;
    this.#syncForm();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  #inputType(): TextFieldType {
    return fieldTypes.has(this.type) ? this.type : "text";
  }

  #syncForm(): void {
    this.#internals.setFormValue(this.value);
    const missing = this.required && this.value === "";
    const input = this.renderRoot.querySelector("input");
    setRequiredValidity(this.#internals, missing, `${this.label || "Field"} is required`, input);
  }

  #onInput(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.invalid = this.required && this.value === "";
    this.#syncForm();
    this.dispatchEvent(
      new CustomEvent<TextFieldChangeDetail>("change", {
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
        <input
          type=${this.#inputType()}
          name=${this.name}
          .value=${this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-invalid=${this.invalid ? "true" : "false"}
          @input=${this.#onInput}
          @change=${this.#onInput}
        />
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-text-field": ChikmikTextField;
  }
}
