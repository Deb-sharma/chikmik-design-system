import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import "@chikmik/elements";
import type {
  ChartPoint,
  DataTableColumn,
  DataTableRow,
  SelectOption,
} from "@chikmik/elements";

/**
 * Catalog adapter for Select. Maps catalog props onto chikmik-select.
 */
@customElement("chikmik-a2ui-select")
export class ChikmikA2uiSelect extends LitElement {
  @property()
  label = "";

  @property()
  value = "";

  @property({ attribute: false })
  options: SelectOption[] = [];

  @property()
  name = "";

  @property({ type: Boolean })
  required = false;

  @property({ type: Boolean })
  disabled = false;

  #onChange(event: Event): void {
    const detail = (event as CustomEvent<{ value: string }>).detail;
    this.value = detail.value;
    this.dispatchEvent(
      new CustomEvent("change", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`<chikmik-select
      label=${this.label}
      name=${this.name}
      value=${this.value}
      .options=${this.options}
      ?required=${this.required}
      ?disabled=${this.disabled}
      @change=${this.#onChange}
    ></chikmik-select>`;
  }
}

/**
 * Catalog adapter for DateRange.
 */
@customElement("chikmik-a2ui-date-range")
export class ChikmikA2uiDateRange extends LitElement {
  @property()
  label = "";

  @property()
  start = "";

  @property()
  end = "";

  @property({ type: Boolean })
  disabled = false;

  #onChange(event: Event): void {
    const detail = (event as CustomEvent<{ start: string; end: string }>).detail;
    this.start = detail.start;
    this.end = detail.end;
    this.dispatchEvent(
      new CustomEvent("change", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`<chikmik-date-range
      label=${this.label}
      start=${this.start}
      end=${this.end}
      ?disabled=${this.disabled}
      @change=${this.#onChange}
    ></chikmik-date-range>`;
  }
}

/**
 * Catalog adapter for ForecastChart.
 */
@customElement("chikmik-a2ui-forecast-chart")
export class ChikmikA2uiForecastChart extends LitElement {
  @property()
  title = "";

  @property()
  state = "ready";

  @property({ attribute: false })
  actuals: ChartPoint[] = [];

  @property({ attribute: false })
  prediction: ChartPoint[] = [];

  @property({ attribute: false })
  lower: ChartPoint[] = [];

  @property({ attribute: false })
  upper: ChartPoint[] = [];

  @property()
  errorMessage = "";

  @property({ type: Boolean })
  tableView = false;

  protected render() {
    return html`<chikmik-forecast-chart
      title=${this.title}
      state=${this.state}
      .actuals=${this.actuals}
      .prediction=${this.prediction}
      .lower=${this.lower}
      .upper=${this.upper}
      errorMessage=${this.errorMessage}
      ?tableView=${this.tableView}
    ></chikmik-forecast-chart>`;
  }
}

/**
 * Catalog adapter for Row. Light-DOM children project into the row slot.
 */
@customElement("chikmik-a2ui-row")
export class ChikmikA2uiRow extends LitElement {
  protected render() {
    return html`<chikmik-row><slot></slot></chikmik-row>`;
  }
}

/**
 * Catalog adapter for Column. Light-DOM children project into the column slot.
 */
@customElement("chikmik-a2ui-column")
export class ChikmikA2uiColumn extends LitElement {
  protected render() {
    return html`<chikmik-column><slot></slot></chikmik-column>`;
  }
}

/**
 * Catalog adapter for Card. The light-DOM child projects into the card slot.
 */
@customElement("chikmik-a2ui-card")
export class ChikmikA2uiCard extends LitElement {
  protected render() {
    return html`<chikmik-card><slot></slot></chikmik-card>`;
  }
}

/**
 * Catalog adapter for Text.
 */
@customElement("chikmik-a2ui-text")
export class ChikmikA2uiText extends LitElement {
  @property()
  text = "";

  protected render() {
    return html`<chikmik-text text=${this.text}></chikmik-text>`;
  }
}

/**
 * Catalog adapter for Button.
 */
@customElement("chikmik-a2ui-button")
export class ChikmikA2uiButton extends LitElement {
  @property()
  label = "";

  @property()
  type = "button";

  @property({ type: Boolean })
  disabled = false;

  #onClick(event: Event): void {
    const detail = (event as CustomEvent<{ label: string }>).detail;
    this.dispatchEvent(
      new CustomEvent("click", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`<chikmik-button
      label=${this.label}
      type=${this.type}
      ?disabled=${this.disabled}
      @click=${this.#onClick}
    ></chikmik-button>`;
  }
}

/**
 * Catalog adapter for DataTable.
 */
@customElement("chikmik-a2ui-data-table")
export class ChikmikA2uiDataTable extends LitElement {
  @property()
  label = "";

  @property({ attribute: false })
  columns: DataTableColumn[] = [];

  @property({ attribute: false })
  rows: DataTableRow[] = [];

  @property()
  state = "ready";

  @property()
  errorMessage = "";

  @property({ type: Number })
  pageSize = 5;

  #forward(name: string, event: Event): void {
    this.dispatchEvent(
      new CustomEvent(name, {
        detail: (event as CustomEvent).detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`<chikmik-data-table
      label=${this.label}
      .columns=${this.columns}
      .rows=${this.rows}
      state=${this.state}
      errorMessage=${this.errorMessage}
      .pageSize=${this.pageSize}
      @sort-change=${(event: Event) => this.#forward("sort-change", event)}
      @page-change=${(event: Event) => this.#forward("page-change", event)}
    ></chikmik-data-table>`;
  }
}
