import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { setRequiredValidity } from "./form-association.js";

export type CheckboxChangeDetail = { checked: boolean };

/**
 * Labelled checkbox. Form-associated and keyboard operable.
 */
@customElement("chikmik-checkbox")
export class ChikmikCheckbox extends LitElement {
  static formAssociated = true;

  static styles = css`
    :host {
      display: inline-flex;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-input-fg);
    }

    label {
      display: inline-flex;
      gap: var(--chikmik-space-xs);
      align-items: center;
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

  @property({ type: Boolean })
  checked = false;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  required = false;

  #internals = this.attachInternals();
  #defaultChecked = false;
  #defaultsReady = false;

  protected firstUpdated(): void {
    this.#defaultChecked = this.checked;
    this.#defaultsReady = true;
    this.#syncForm();
  }

  protected updated(): void {
    this.#syncForm();
  }

  formResetCallback(): void {
    this.checked = this.#defaultsReady ? this.#defaultChecked : false;
    this.#syncForm();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  #syncForm(): void {
    this.#internals.setFormValue(this.checked ? "on" : null);
    const input = this.renderRoot.querySelector("input");
    setRequiredValidity(
      this.#internals,
      this.required && !this.checked,
      `${this.label || "Field"} is required`,
      input,
    );
  }

  #onChange(event: Event): void {
    this.checked = (event.target as HTMLInputElement).checked;
    this.#syncForm();
    this.dispatchEvent(
      new CustomEvent<CheckboxChangeDetail>("change", {
        detail: { checked: this.checked },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`<label>
      <input
        type="checkbox"
        name=${this.name}
        .checked=${this.checked}
        ?disabled=${this.disabled}
        ?required=${this.required}
        @change=${this.#onChange}
      />
      <span>${this.label}</span>
    </label>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-checkbox": ChikmikCheckbox;
  }
}
