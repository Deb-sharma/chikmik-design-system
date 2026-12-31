import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";

/**
 * Titled dialog. Escape closes it and focus returns to the opener.
 */
@customElement("chikmik-modal")
export class ChikmikModal extends LitElement {
  static styles = css`
    :host {
      display: contents;
      font-family: var(--chikmik-font-family-body);
    }

    dialog {
      background: var(--chikmik-card-bg);
      color: var(--chikmik-color-text-primary);
      border: 1px solid var(--chikmik-card-border);
      border-radius: var(--chikmik-card-radius);
      padding: var(--chikmik-space-md);
    }

    dialog:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
    }
  `;

  @property()
  title = "";

  @query("dialog")
  private dialog?: HTMLDialogElement;

  #opener: HTMLElement | null = null;

  open(opener?: EventTarget | null): void {
    const active = document.activeElement;
    this.#opener =
      (opener instanceof HTMLElement ? opener : null) ??
      (active instanceof HTMLElement ? active : null);
    if (this.dialog && !this.dialog.open) this.dialog.showModal();
  }

  close(): void {
    this.dialog?.close();
  }

  #onClose(): void {
    this.#opener?.focus();
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  protected render() {
    return html`
      <slot name="trigger" @click=${(event: Event) => this.open(event.composedPath()[0])}></slot>
      <dialog aria-labelledby="title" @close=${this.#onClose}>
        <h2 id="title">${this.title}</h2>
        <slot></slot>
      </dialog>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-modal": ChikmikModal;
  }
}
