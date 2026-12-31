import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import * as echarts from "echarts/core";
import { BarChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([BarChart, GridComponent, TooltipComponent, CanvasRenderer]);

export type BarPoint = { x: string; y: number };
export type BarChartState = "ready" | "loading" | "empty" | "error";

/**
 * Bar chart from host-provided values. Tooltips are plain text and a table view is available.
 */
@customElement("chikmik-bar-chart")
export class ChikmikBarChart extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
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

    button:focus-visible {
      outline: 2px solid var(--chikmik-focus-ring);
      outline-offset: 2px;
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
  `;

  @property()
  title = "";

  @property({ attribute: false })
  values: BarPoint[] = [];

  @property()
  state: BarChartState = "ready";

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

  #draw(): void {
    if (this.tableView || this.state !== "ready" || this.values.length === 0) {
      this.#chart?.dispose();
      this.#chart = undefined;
      return;
    }
    if (!this.chartEl) return;
    this.#chart ??= echarts.init(this.chartEl);
    this.#resize ??= new ResizeObserver(() => this.#chart?.resize());
    this.#resize.observe(this.chartEl);
    this.#chart.setOption({
      textStyle: { color: getComputedStyle(this).getPropertyValue("--chikmik-color-text-primary").trim() },
      tooltip: {
        trigger: "axis",
        formatter: (params: unknown) => {
          const item = (Array.isArray(params) ? params[0] : params) as { name?: string; value?: unknown };
          return `${item.name ?? ""}: ${String(item.value ?? "")}`;
        },
      },
      xAxis: { type: "category", data: this.values.map((point) => point.x) },
      yAxis: { type: "value" },
      series: [
        {
          type: "bar",
          data: this.values.map((point) => point.y),
          color: getComputedStyle(this).getPropertyValue("--chikmik-color-series-1").trim(),
        },
      ],
    });
  }

  #toggle(): void {
    this.tableView = !this.tableView;
    this.dispatchEvent(
      new CustomEvent("view-change", {
        detail: { tableView: this.tableView },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #status(): string {
    if (this.state === "loading") return "Loading chart";
    if (this.state === "error") return this.errorMessage || "Chart unavailable";
    if (this.state === "empty" || this.values.length === 0) return "No chart data";
    return "";
  }

  protected render() {
    const status = this.#status();
    const showChart = !status && !this.tableView;
    const showTable = this.state === "ready" && this.tableView;
    return html`
      <div class="toolbar">
        <strong>${this.title}</strong>
        <button type="button" @click=${this.#toggle}>${this.tableView ? "Show chart" : "Show table"}</button>
      </div>
      ${status ? html`<p>${status}</p>` : null}
      ${showChart ? html`<div class="chart" role="img" aria-label=${this.title}></div>` : null}
      ${showTable
        ? html`<table>
            <thead>
              <tr><th>Label</th><th>Value</th></tr>
            </thead>
            <tbody>
              ${this.values.map((point) => html`<tr><td>${point.x}</td><td>${String(point.y)}</td></tr>`)}
            </tbody>
          </table>`
        : null}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-bar-chart": ChikmikBarChart;
  }
}
