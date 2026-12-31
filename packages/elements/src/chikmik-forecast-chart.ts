import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, LegendComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([LineChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer]);

export type ChartPoint = {
  x: string;
  y: number;
};

export type ForecastChartState = "ready" | "loading" | "empty" | "error" | "insufficient-history";

/**
 * Forecast chart with actuals, prediction, bands, and a table view.
 * Hosts pass series data. The element never fetches or computes a forecast.
 */
@customElement("chikmik-forecast-chart")
export class ChikmikForecastChart extends LitElement {
  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
      background: var(--chikmik-color-bg-surface);
      border: 1px solid var(--chikmik-color-border-default);
      border-radius: var(--chikmik-card-radius);
      padding: var(--chikmik-space-md);
    }

    .toolbar {
      display: flex;
      justify-content: space-between;
      gap: var(--chikmik-space-sm);
      margin-bottom: var(--chikmik-space-sm);
    }

    button {
      background: var(--chikmik-button-bg);
      color: var(--chikmik-button-fg);
      border: 1px solid var(--chikmik-button-border);
      border-radius: var(--chikmik-button-radius);
      padding: var(--chikmik-space-xs) var(--chikmik-space-sm);
      font: inherit;
    }

    .chart {
      width: 100%;
      height: calc(var(--chikmik-space-xl) * 8);
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      text-align: left;
      padding: var(--chikmik-space-xs);
      border-bottom: 1px solid var(--chikmik-color-border-default);
    }

    .status {
      margin: 0;
    }
  `;

  @property()
  title = "";

  @property()
  state: ForecastChartState = "ready";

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

  @query(".chart")
  private chartEl?: HTMLDivElement;

  #chart: echarts.ECharts | undefined;
  #resize?: ResizeObserver;
  #theme?: MutationObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this.#theme = new MutationObserver(() => this.#draw());
    this.#theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  disconnectedCallback(): void {
    this.#resize?.disconnect();
    this.#theme?.disconnect();
    this.#chart?.dispose();
    super.disconnectedCallback();
  }

  protected updated(): void {
    this.#draw();
  }

  #token(name: string): string {
    return getComputedStyle(this).getPropertyValue(name).trim();
  }

  #categories(): string[] {
    const labels = new Set<string>();
    for (const series of [this.actuals, this.prediction, this.lower, this.upper]) {
      for (const point of series) labels.add(point.x);
    }
    return [...labels];
  }

  #values(points: ChartPoint[], categories: string[]): Array<number | null> {
    return categories.map((label) => points.find((point) => point.x === label)?.y ?? null);
  }

  #draw(): void {
    if (this.tableView || (this.state !== "ready" && this.state !== "insufficient-history")) {
      this.#chart?.dispose();
      this.#chart = undefined;
      return;
    }
    if (!this.chartEl) return;
    this.#chart ??= echarts.init(this.chartEl);
    this.#resize ??= new ResizeObserver(() => this.#chart?.resize());
    this.#resize.observe(this.chartEl);

    const categories = this.#categories();
    const showPrediction = this.state !== "insufficient-history";
    const series = [
      {
        name: "Actuals",
        type: "line" as const,
        data: this.#values(this.actuals, categories),
        color: this.#token("--chikmik-color-series-1"),
      },
    ];
    if (showPrediction) {
      series.push(
        {
          name: "Prediction",
          type: "line" as const,
          data: this.#values(this.prediction, categories),
          color: this.#token("--chikmik-color-series-2"),
        },
        {
          name: "Lower",
          type: "line" as const,
          data: this.#values(this.lower, categories),
          color: this.#token("--chikmik-color-series-3"),
        },
        {
          name: "Upper",
          type: "line" as const,
          data: this.#values(this.upper, categories),
          color: this.#token("--chikmik-color-series-3"),
        },
      );
    }

    this.#chart.setOption({
      textStyle: { color: this.#token("--chikmik-color-text-primary") },
      tooltip: {
        trigger: "axis",
        formatter: (params: unknown) => {
          const items = Array.isArray(params) ? params : [params];
          return items
            .map((item) => {
              const row = item as { seriesName?: string; name?: string; value?: unknown };
              return `${row.seriesName ?? ""} ${row.name ?? ""}: ${String(row.value ?? "")}`;
            })
            .join("\n");
        },
      },
      legend: { data: series.map((item) => item.name) },
      xAxis: { type: "category", data: categories },
      yAxis: { type: "value" },
      series,
    });
  }

  #toggleView(): void {
    this.tableView = !this.tableView;
    this.dispatchEvent(
      new CustomEvent("view-change", {
        detail: { tableView: this.tableView },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #statusText(): string {
    if (this.state === "loading") return "Loading forecast";
    if (this.state === "empty") return "No forecast data";
    if (this.state === "error") return this.errorMessage || "Forecast unavailable";
    if (this.state === "insufficient-history") return "Insufficient history for a prediction";
    return "";
  }

  protected render() {
    const status = this.#statusText();
    const showChart = (this.state === "ready" || this.state === "insufficient-history") && !this.tableView;
    const showTable = this.tableView && (this.state === "ready" || this.state === "insufficient-history");
    return html`
      <div class="toolbar">
        <strong>${this.title}</strong>
        <button type="button" @click=${this.#toggleView}>
          ${this.tableView ? "Show chart" : "Show table"}
        </button>
      </div>
      ${status ? html`<p class="status">${status}</p>` : null}
      ${showChart ? html`<div class="chart" role="img" aria-label=${this.title}></div>` : null}
      ${showTable ? this.#renderTable() : null}
    `;
  }

  #renderTable() {
    const categories = this.#categories();
    const showPrediction = this.state !== "insufficient-history";
    return html`
      <table>
        <thead>
          <tr>
            <th>Period</th>
            <th>Actuals</th>
            ${showPrediction ? html`<th>Prediction</th><th>Lower</th><th>Upper</th>` : null}
          </tr>
        </thead>
        <tbody>
          ${categories.map(
            (label) => html`<tr>
              <td>${label}</td>
              <td>${this.actuals.find((point) => point.x === label)?.y ?? ""}</td>
              ${showPrediction
                ? html`<td>${this.prediction.find((point) => point.x === label)?.y ?? ""}</td>
                    <td>${this.lower.find((point) => point.x === label)?.y ?? ""}</td>
                    <td>${this.upper.find((point) => point.x === label)?.y ?? ""}</td>`
                : null}
            </tr>`,
          )}
        </tbody>
      </table>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-forecast-chart": ChikmikForecastChart;
  }
}
