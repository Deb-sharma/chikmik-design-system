import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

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

  #internals = this.attachInternals();

  protected updated(): void {
    this.#internals.setFormValue(this.value);
    const select = this.renderRoot.querySelector("select");
    if (select && select.value !== this.value) select.value = this.value;
  }

  #onChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.value = select.value;
    this.#internals.setFormValue(this.value);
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
        <select .value=${this.value} ?disabled=${this.disabled} @change=${this.#onChange}>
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
