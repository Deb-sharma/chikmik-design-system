import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { setRequiredValidity } from "./form-association.js";

export type RadioOption = { value: string; label: string };
export type RadioGroupChangeDetail = { value: string };

/**
 * Labelled radio group. Arrow keys change the selected option.
 */
@customElement("chikmik-radio-group")
export class ChikmikRadioGroup extends LitElement {
  static formAssociated = true;

  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-input-fg);
    }

    fieldset {
      border: 0;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--chikmik-space-xs);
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

  @property()
  value = "";

  @property({ attribute: false })
  options: RadioOption[] = [];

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
    const input = this.renderRoot.querySelector("input");
    setRequiredValidity(
      this.#internals,
      this.required && this.value === "",
      `${this.label || "Field"} is required`,
      input,
    );
  }

  #select(value: string): void {
    this.value = value;
    this.#syncForm();
    this.dispatchEvent(
      new CustomEvent<RadioGroupChangeDetail>("change", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #onKey(event: KeyboardEvent): void {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const values = this.options.map((option) => option.value);
    const index = Math.max(0, values.indexOf(this.value));
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = values[(index + delta + values.length) % values.length];
    if (next) this.#select(next);
  }

  protected render() {
    return html`<fieldset @keydown=${this.#onKey}>
      <legend>${this.label}</legend>
      ${this.options.map(
        (option) => html`<label>
          <input
            type="radio"
            name=${this.name || this.label}
            value=${option.value}
            .checked=${this.value === option.value}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${() => this.#select(option.value)}
          />
          <span>${option.label}</span>
        </label>`,
      )}
    </fieldset>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-radio-group": ChikmikRadioGroup;
  }
}
