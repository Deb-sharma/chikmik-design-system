import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";

export type DataTableColumn = {
  key: string;
  label: string;
};

export type DataTableRow = Record<string, string | number | boolean>;

export type DataTableState = "ready" | "loading" | "empty" | "error";

/**
 * Sortable, paged table. Hosts pass columns and rows. The element never fetches.
 */
@customElement("chikmik-data-table")
export class ChikmikDataTable extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--chikmik-font-family-body);
      color: var(--chikmik-color-text-primary);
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

    button {
      background: var(--chikmik-button-bg);
      color: var(--chikmik-button-fg);
      border: 1px solid var(--chikmik-button-border);
      font: inherit;
      padding: var(--chikmik-space-xs) var(--chikmik-space-sm);
    }

    .pager {
      display: flex;
      gap: var(--chikmik-space-sm);
      margin-top: var(--chikmik-space-sm);
    }
  `;

  @property()
  label = "";

  @property({ attribute: false })
  columns: DataTableColumn[] = [];

  @property({ attribute: false })
  rows: DataTableRow[] = [];

  @property()
  state: DataTableState = "ready";

  @property()
  errorMessage = "";

  @property({ type: Number })
  pageSize = 5;

  @state()
  private sortKey = "";

  @state()
  private sortDirection: "asc" | "desc" = "asc";

  @state()
  private page = 0;

  #sortedRows(): DataTableRow[] {
    const rows = [...this.rows];
    if (!this.sortKey) return rows;
    const direction = this.sortDirection === "asc" ? 1 : -1;
    return rows.sort((left, right) => {
      const a = String(left[this.sortKey] ?? "");
      const b = String(right[this.sortKey] ?? "");
      return a.localeCompare(b, undefined, { numeric: true }) * direction;
    });
  }

  #pageRows(): DataTableRow[] {
    const size = this.pageSize > 0 ? this.pageSize : this.rows.length || 1;
    const start = this.page * size;
    return this.#sortedRows().slice(start, start + size);
  }

  #sort(key: string): void {
    if (this.sortKey === key) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortKey = key;
      this.sortDirection = "asc";
    }
    this.page = 0;
    this.dispatchEvent(
      new CustomEvent("sort-change", {
        detail: { key: this.sortKey, direction: this.sortDirection },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #setPage(page: number): void {
    this.page = page;
    this.dispatchEvent(
      new CustomEvent("page-change", {
        detail: { page: this.page },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #status(): string {
    if (this.state === "loading") return "Loading table";
    if (this.state === "error") return this.errorMessage || "Table unavailable";
    if (this.state === "empty" || this.rows.length === 0) return "No rows";
    return "";
  }

  protected render() {
    const status = this.#status();
    const showTable = !status;
    const size = this.pageSize > 0 ? this.pageSize : this.rows.length || 1;
    const pageCount = Math.max(1, Math.ceil(this.#sortedRows().length / size));
    return html`
      ${status ? html`<p>${status}</p>` : null}
      ${showTable
        ? html`<table aria-label=${this.label}>
            <thead>
              <tr>
                ${this.columns.map(
                  (column) => html`<th aria-sort=${this.sortKey === column.key ? this.sortDirection + "ending" : "none"}>
                    <button type="button" @click=${() => this.#sort(column.key)}>${column.label}</button>
                  </th>`,
                )}
              </tr>
            </thead>
            <tbody>
              ${this.#pageRows().map(
                (row) => html`<tr>
                  ${this.columns.map((column) => html`<td>${String(row[column.key] ?? "")}</td>`)}
                </tr>`,
              )}
            </tbody>
          </table>
          <div class="pager">
            <button type="button" ?disabled=${this.page === 0} @click=${() => this.#setPage(this.page - 1)}>
              Previous
            </button>
            <button
              type="button"
              ?disabled=${this.page >= pageCount - 1}
              @click=${() => this.#setPage(this.page + 1)}
            >
              Next
            </button>
          </div>`
        : null}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "chikmik-data-table": ChikmikDataTable;
  }
}
