import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";

type Field = HTMLElement & {
  name?: string;
  label?: string;
  value?: string;
  start?: string;
  end?: string;
  checked?: boolean;
  required?: boolean;
};

type FieldDefault = {
  value?: string | undefined;
  start?: string | undefined;
  end?: string | undefined;
  checked?: boolean | undefined;
};

export type FormSubmitDetail = { values: Record<string, string> };

/**
 * Collects values from slotted Chikmik inputs and emits one submit event.
 */
@customElement("chikmik-form")
export class ChikmikForm extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
    }

    .summary {
      color: var(--chikmik-color-status-danger);
    }

    form {
      display: flex;
      flex-direction: column;
      gap: var(--chikmik-space-md);
    }

    .actions {
      display: flex;
      gap: var(--chikmik-space-sm);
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

  @state()
  private errors: string[] = [];

  #defaults = new Map<Field, FieldDefault>();

  #fields(): Field[] {
    const assigned = this.renderRoot.querySelector("slot")?.assignedElements({ flatten: true }) ?? [];
    const direct = [...this.querySelectorAll<Field>(":scope > *")];
    return [...new Set([...direct, ...assigned])] as Field[];
  }

  #rememberDefaults(): void {
    for (const field of this.#fields()) {
      if (this.#defaults.has(field)) continue;
      this.#defaults.set(field, {
        value: field.value,
        start: field.start,
        end: field.end,
        checked: field.checked,
      });
    }
  }

  #values(): Record<string, string> {
    const values: Record<string, string> = {};
    for (const field of this.#fields()) {
      const key = field.name || field.label;
      if (!key) continue;
      if (field.localName === "chikmik-checkbox") {
        values[key] = field.checked ? "on" : "";
      } else if (field.localName === "chikmik-date-range") {
        values[key] = `${field.start ?? ""}/${field.end ?? ""}`;
      } else if (field.value !== undefined) {
        values[key] = String(field.value);
      }
    }
    return values;
  }

  #validate(): string[] {
    const messages: string[] = [];
    for (const field of this.#fields()) {
      if (!field.required) continue;
      const name = field.label || field.name || "Field";
      if (field.localName === "chikmik-checkbox" && !field.checked) {
        messages.push(`${name} is required`);
      } else if (field.localName === "chikmik-date-range" && (!field.start || !field.end)) {
        messages.push(`${name} is required`);
      } else if (field.localName !== "chikmik-checkbox" && field.localName !== "chikmik-date-range" && (field.value === undefined || field.value === "")) {
        messages.push(`${name} is required`);
      }
    }
    return messages;
  }

  #onSlotClick(event: Event): void {
    const button = event
      .composedPath()
      .find((node) => node instanceof HTMLElement && node.localName === "chikmik-button") as
      | (HTMLElement & { type?: string; disabled?: boolean })
      | undefined;
    if (!button || button.disabled) return;
    if (button.type === "submit") {
      event.preventDefault();
      this.#submit(event);
    }
    if (button.type === "reset") {
      event.preventDefault();
      this.#reset();
    }
  }

  #submit(event: Event): void {
    event.preventDefault();
    this.#rememberDefaults();
    this.errors = this.#validate();
    for (const field of this.#fields()) {
      if (field.required && this.errors.some((message) => message.startsWith(field.label || field.name || "Field"))) {
        (field as HTMLElement & { invalid?: boolean }).invalid = true;
      }
    }
    if (this.errors.length) return;
    this.dispatchEvent(
      new CustomEvent<FormSubmitDetail>("submit", {
        detail: { values: this.#values() },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #reset(): void {
    this.errors = [];
    this.#rememberDefaults();
    for (const field of this.#fields()) {
      const initial = this.#defaults.get(field);
      if (!initial) continue;
      if (field.localName === "chikmik-checkbox") field.checked = Boolean(initial.checked);
      else if (field.localName === "chikmik-date-range") {
        field.start = initial.start ?? "";
        field.end = initial.end ?? "";
      } else if (initial.value !== undefined) {
        field.value = initial.value;
      }
    }
    this.dispatchEvent(new CustomEvent("reset", { bubbles: true, composed: true }));
  }

  protected firstUpdated(): void {
    this.#rememberDefaults();
  }

  protected render() {
    return html`<form aria-label=${this.label} @submit=${this.#submit} @reset=${this.#reset}>
      ${this.errors.length
        ? html`<ul class="summary">
            ${this.errors.map((message) => html`<li>${message}</li>`)}
          </ul>`
        : null}
      <slot @slotchange=${() => this.#rememberDefaults()} @click=${this.#onSlotClick}></slot>
      <div class="actions">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-form": ChikmikForm;
  }
}
