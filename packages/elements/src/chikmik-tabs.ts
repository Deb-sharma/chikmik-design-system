import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

export type TabItem = { id: string; label: string };
export type TabsChangeDetail = { selected: string };

/**
 * ARIA tabs. Arrow, Home, and End keys move selection.
 */
@customElement("chikmik-tabs")
export class ChikmikTabs extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
    }

    [role="tablist"] {
      display: flex;
      gap: var(--chikmik-space-sm);
      border-bottom: 1px solid var(--chikmik-color-border-default);
    }

    [role="tab"] {
      background: transparent;
      color: inherit;
      border: 0;
      font: inherit;
      padding: var(--chikmik-space-sm);
    }

    [role="tab"]:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
    }

    [role="tab"][aria-selected="true"] {
      border-bottom: 2px solid var(--chikmik-color-text-primary);
    }

    ::slotted([hidden]) {
      display: none !important;
    }
  `;

  @property()
  label = "";

  @property()
  selected = "";

  @property({ attribute: false })
  tabs: TabItem[] = [];

  #select(id: string, moveFocus = false): void {
    this.selected = id;
    this.dispatchEvent(
      new CustomEvent<TabsChangeDetail>("change", {
        detail: { selected: this.selected },
        bubbles: true,
        composed: true,
      }),
    );
    if (moveFocus) {
      void this.updateComplete.then(() => {
        this.renderRoot.querySelector<HTMLElement>(`#tab-${id}`)?.focus();
      });
    }
  }

  #onKey(event: KeyboardEvent): void {
    const ids = this.tabs.map((tab) => tab.id);
    const index = Math.max(0, ids.indexOf(this.selected));
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = ids[(index + 1) % ids.length];
      if (next) this.#select(next, true);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = ids[(index - 1 + ids.length) % ids.length];
      if (next) this.#select(next, true);
    }
    if (event.key === "Home") {
      event.preventDefault();
      const next = ids[0];
      if (next) this.#select(next, true);
    }
    if (event.key === "End") {
      event.preventDefault();
      const next = ids.at(-1);
      if (next) this.#select(next, true);
    }
  }

  protected render() {
    const selected = this.selected || this.tabs[0]?.id || "";
    return html`
      <div role="tablist" aria-label=${this.label} @keydown=${this.#onKey}>
        ${this.tabs.map(
          (tab) => html`<button
            type="button"
            role="tab"
            id=${`tab-${tab.id}`}
            aria-controls=${`panel-${tab.id}`}
            aria-selected=${selected === tab.id}
            tabindex=${selected === tab.id ? "0" : "-1"}
            @click=${() => this.#select(tab.id)}
          >
            ${tab.label}
          </button>`,
        )}
      </div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>
    `;
  }

  protected updated(): void {
    const selected = this.selected || this.tabs[0]?.id || "";
    const assigned = this.renderRoot.querySelector("slot")?.assignedElements({ flatten: true }) ?? [];
    const panels = (assigned.length ? assigned : [...this.querySelectorAll(":scope > *")]) as HTMLElement[];
    panels.forEach((panel, index) => {
      const tab = this.tabs[index];
      const active = tab?.id === selected;
      panel.hidden = !active;
      if (tab) {
        panel.id = `panel-${tab.id}`;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", `tab-${tab.id}`);
      }
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-tabs": ChikmikTabs;
  }
}
