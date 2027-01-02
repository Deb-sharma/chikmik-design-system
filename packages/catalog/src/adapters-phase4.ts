import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import "@chikmik/elements";
import type { BarPoint, ChikmikModal, DonutSlice, RadioOption, TabItem } from "@chikmik/elements";

/**
 * Catalog adapters for the remaining core components.
 */
@customElement("chikmik-a2ui-kpi-tile")
export class ChikmikA2uiKpiTile extends LitElement {
  @property() label = "";
  @property() value = "";
  @property() state = "ready";
  @property() errorMessage = "";
  protected render() {
    return html`<chikmik-kpi-tile label=${this.label} value=${this.value} state=${this.state} errorMessage=${this.errorMessage}></chikmik-kpi-tile>`;
  }
}

@customElement("chikmik-a2ui-alert")
export class ChikmikA2uiAlert extends LitElement {
  @property() status = "info";
  @property() message = "";
  protected render() {
    return html`<chikmik-alert status=${this.status} message=${this.message}></chikmik-alert>`;
  }
}

@customElement("chikmik-a2ui-checkbox")
export class ChikmikA2uiCheckbox extends LitElement {
  @property() label = "";
  @property() name = "";
  @property({ type: Boolean }) checked = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) required = false;
  #onChange(event: Event): void {
    this.checked = (event as CustomEvent<{ checked: boolean }>).detail.checked;
    this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: true, composed: true }));
  }
  protected render() {
    return html`<chikmik-checkbox label=${this.label} name=${this.name} ?checked=${this.checked} ?disabled=${this.disabled} ?required=${this.required} @change=${this.#onChange}></chikmik-checkbox>`;
  }
}

@customElement("chikmik-a2ui-radio-group")
export class ChikmikA2uiRadioGroup extends LitElement {
  @property() label = "";
  @property() name = "";
  @property() value = "";
  @property({ attribute: false }) options: RadioOption[] = [];
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) required = false;
  #onChange(event: Event): void {
    this.value = (event as CustomEvent<{ value: string }>).detail.value;
    this.dispatchEvent(new CustomEvent("change", { detail: { value: this.value }, bubbles: true, composed: true }));
  }
  protected render() {
    return html`<chikmik-radio-group label=${this.label} name=${this.name} value=${this.value} .options=${this.options} ?disabled=${this.disabled} ?required=${this.required} @change=${this.#onChange}></chikmik-radio-group>`;
  }
}

@customElement("chikmik-a2ui-tabs")
export class ChikmikA2uiTabs extends LitElement {
  @property() label = "";
  @property() selected = "";
  @property({ attribute: false }) tabs: TabItem[] = [];
  #onChange(event: Event): void {
    this.selected = (event as CustomEvent<{ selected: string }>).detail.selected;
    this.dispatchEvent(new CustomEvent("change", { detail: { selected: this.selected }, bubbles: true, composed: true }));
  }
  protected render() {
    return html`<chikmik-tabs label=${this.label} selected=${this.selected} .tabs=${this.tabs} @change=${this.#onChange}><slot></slot></chikmik-tabs>`;
  }
}

/**
 * Modal adapter. The dialog stays closed until the trigger is activated.
 */
@customElement("chikmik-a2ui-modal")
export class ChikmikA2uiModal extends LitElement {
  @property() title = "";

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener("click", this.#onClick);
  }

  disconnectedCallback(): void {
    this.removeEventListener("click", this.#onClick);
    super.disconnectedCallback();
  }

  #onClick = (event: Event): void => {
    const trigger = this.renderRoot.querySelector('slot[name="trigger"]') as HTMLSlotElement | null;
    const assigned = trigger?.assignedElements({ flatten: true }) ?? [];
    if (!assigned.some((node) => event.composedPath().includes(node))) return;
    const modal = this.renderRoot.querySelector("chikmik-modal") as ChikmikModal | null;
    modal?.open(assigned[0] ?? event.composedPath()[0]);
  };

  protected render() {
    return html`<chikmik-modal title=${this.title}>
      <slot name="trigger" slot="trigger"></slot>
      <slot></slot>
    </chikmik-modal>`;
  }
}

@customElement("chikmik-a2ui-form")
export class ChikmikA2uiForm extends LitElement {
  @property() label = "";
  #onSubmit(event: Event): void {
    this.dispatchEvent(new CustomEvent("submit", { detail: (event as CustomEvent).detail, bubbles: true, composed: true }));
  }
  protected render() {
    return html`<chikmik-form label=${this.label} @submit=${this.#onSubmit}><slot></slot></chikmik-form>`;
  }
}

@customElement("chikmik-a2ui-icon")
export class ChikmikA2uiIcon extends LitElement {
  @property() name = "";
  @property() label = "";
  @property({ type: Boolean }) decorative = false;
  @property() size = "md";
  protected render() {
    return html`<chikmik-icon name=${this.name} label=${this.label} ?decorative=${this.decorative} size=${this.size}></chikmik-icon>`;
  }
}

@customElement("chikmik-a2ui-bar-chart")
export class ChikmikA2uiBarChart extends LitElement {
  @property() title = "";
  @property({ attribute: false }) values: BarPoint[] = [];
  @property() state = "ready";
  @property() errorMessage = "";
  @property({ type: Boolean }) tableView = false;
  protected render() {
    return html`<chikmik-bar-chart title=${this.title} .values=${this.values} state=${this.state} errorMessage=${this.errorMessage} ?tableView=${this.tableView}></chikmik-bar-chart>`;
  }
}

@customElement("chikmik-a2ui-text-field")
export class ChikmikA2uiTextField extends LitElement {
  @property() label = "";
  @property() name = "";
  @property() value = "";
  @property() type = "text";
  @property() placeholder = "";
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  #onChange(event: Event): void {
    this.value = (event as CustomEvent<{ value: string }>).detail.value;
    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }
  protected render() {
    return html`<chikmik-text-field
      label=${this.label}
      name=${this.name}
      value=${this.value}
      type=${this.type}
      placeholder=${this.placeholder}
      ?required=${this.required}
      ?disabled=${this.disabled}
      @change=${this.#onChange}
    ></chikmik-text-field>`;
  }
}

@customElement("chikmik-a2ui-donut-chart")
export class ChikmikA2uiDonutChart extends LitElement {
  @property() title = "";
  @property({ attribute: false }) slices: DonutSlice[] = [];
  @property() state = "ready";
  @property() errorMessage = "";
  @property({ type: Boolean }) tableView = false;
  protected render() {
    return html`<chikmik-donut-chart title=${this.title} .slices=${this.slices} state=${this.state} errorMessage=${this.errorMessage} ?tableView=${this.tableView}></chikmik-donut-chart>`;
  }
}
