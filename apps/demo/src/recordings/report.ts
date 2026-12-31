import { CATALOG_ID } from "@chikmik/catalog/catalog-id";
import type { CatalogComponent } from "@chikmik/catalog";
import { mockSales } from "../recordings.js";

export const savedReport = {
  catalogId: CATALOG_ID,
  savedAt: "2026-12-30T12:00:00.000Z",
  dataSnapshot: mockSales,
  layout: [
    { id: "root", component: "Column", children: ["title", "kpi", "tableCard"] },
    { id: "title", component: "Text", text: "Saved sales report" },
    {
      id: "kpi",
      component: "KpiTile",
      label: "December sales",
      value: "15",
    },
    { id: "tableCard", component: "Card", child: "table" },
    {
      id: "table",
      component: "DataTable",
      label: "Monthly sales",
      columns: { "@path": "/table/columns" },
      rows: { "@path": "/table/rows" },
      state: { "@path": "/table/state" },
      errorMessage: { "@path": "/table/errorMessage" },
      pageSize: 6,
    },
  ] as CatalogComponent[],
};
