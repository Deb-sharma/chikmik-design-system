import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

export type ButtonClickDetail = {
  label: string;
};

export type ButtonType = "button" | "submit" | "reset";

const buttonTypes = new Set<ButtonType>(["button", "submit", "reset"]);

/**
 * Labelled action control. Keyboard activation emits a typed click event.
 */
@customElement("chikmik-button")
export class ChikmikButton extends LitElement {
  static formAssociated = true;

  static styles = css`
    :host {
      display: inline-flex;
      font-family: var(--chikmik-font-family-body);
    }

    button {
      background: var(--chikmik-button-bg);
      color: var(--chikmik-button-fg);
      border: 1px solid var(--chikmik-button-border);
      border-radius: var(--chikmik-button-radius);
      padding: var(--chikmik-space-xs) var(--chikmik-space-sm);
      font: inherit;
    }

    button:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
    }
  `;

  @property()
  label = "";

  @property()
  type: ButtonType = "button";

  @property({ type: Boolean })
  disabled = false;

  #internals = this.attachInternals();

  formResetCallback(): void {
    this.#internals.setFormValue(this.label);
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  #buttonType(): ButtonType {
    return buttonTypes.has(this.type) ? this.type : "button";
  }

  #onClick(event: Event): void {
    event.stopPropagation();
    if (this.disabled) return;
    this.#internals.setFormValue(this.label);
    this.dispatchEvent(
      new CustomEvent<ButtonClickDetail>("click", {
        detail: { label: this.label },
        bubbles: true,
        composed: true,
      }),
    );
    const form = this.#internals.form;
    if (!form) return;
    if (this.#buttonType() === "submit") form.requestSubmit();
    if (this.#buttonType() === "reset") form.reset();
  }

  protected render() {
    return html`<button type=${this.#buttonType()} ?disabled=${this.disabled} @click=${this.#onClick}>
      ${this.label}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-button": ChikmikButton;
  }
}
