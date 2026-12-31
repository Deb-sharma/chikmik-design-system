import { CATALOG_ID } from "@chikmik/catalog/catalog-id";

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const actuals = months.map((month, index) => ({ x: month, y: 10 + index }));
const prediction = [
  { x: "Jan", y: 17 },
  { x: "Feb", y: 18 },
];

export const mockSales = {
  filters: {
    region: "emea",
    regionOptions: [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ],
    start: "2026-07-01",
    end: "2026-12-31",
  },
  chart: {
    state: "ready",
    actuals,
    prediction,
    lower: prediction.map((point) => ({ x: point.x, y: point.y - 2 })),
    upper: prediction.map((point) => ({ x: point.x, y: point.y + 2 })),
    errorMessage: "",
  },
  table: {
    state: "ready",
    columns: [
      { key: "month", label: "Month" },
      { key: "sales", label: "Sales" },
    ],
    rows: actuals.map((point) => ({ month: point.x, sales: String(point.y) })),
    errorMessage: "",
  },
};

const components = [
  { id: "root", component: "Column", children: ["title", "filters", "chartCard", "tableCard"] },
  { id: "title", component: "Text", text: "Sales" },
  { id: "filters", component: "Row", children: ["region", "period"] },
  {
    id: "region",
    component: "Select",
    label: "Region",
    value: { "@path": "/filters/region" },
    options: { "@path": "/filters/regionOptions" },
  },
  {
    id: "period",
    component: "DateRange",
    label: "Period",
    start: { "@path": "/filters/start" },
    end: { "@path": "/filters/end" },
  },
  { id: "chartCard", component: "Card", child: "chart" },
  {
    id: "chart",
    component: "ForecastChart",
    title: "Sales forecast",
    state: { "@path": "/chart/state" },
    actuals: { "@path": "/chart/actuals" },
    prediction: { "@path": "/chart/prediction" },
    lower: { "@path": "/chart/lower" },
    upper: { "@path": "/chart/upper" },
    errorMessage: { "@path": "/chart/errorMessage" },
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
    pageSize: 5,
  },
];

function recording(dataModel: typeof mockSales) {
  return [
    {
      version: "1.0",
      createSurface: {
        surfaceId: "sales",
        catalogId: CATALOG_ID,
        dataModel,
      },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "sales",
        components,
      },
    },
  ];
}

export const recordings = {
  default: recording(mockSales),
  loading: recording({
    ...mockSales,
    chart: { ...mockSales.chart, state: "loading" },
    table: { ...mockSales.table, state: "loading" },
  }),
  empty: recording({
    ...mockSales,
    chart: { ...mockSales.chart, state: "empty", actuals: [], prediction: [], lower: [], upper: [] },
    table: { ...mockSales.table, state: "empty", rows: [] },
  }),
  error: recording({
    ...mockSales,
    chart: { ...mockSales.chart, state: "error", errorMessage: "Forecast unavailable" },
    table: { ...mockSales.table, state: "error", errorMessage: "Table unavailable" },
  }),
  invalid: [
    {
      version: "1.0",
      createSurface: {
        surfaceId: "sales",
        catalogId: CATALOG_ID,
        dataModel: mockSales,
      },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "sales",
        components: [{ id: "tile", component: "Sparkline", label: "Sales" }],
      },
    },
  ],
};

export type RecordingName = keyof typeof recordings;
