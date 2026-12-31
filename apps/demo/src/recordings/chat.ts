import type { CatalogComponent } from "@chikmik/catalog";
import { recording } from "../payload.js";

export const chatModels = {
  first: {
    region: "emea",
    regionOptions: [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ],
  },
  second: {
    region: "amer",
    regionOptions: [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ],
  },
};

function chatComponents(prefix: string): CatalogComponent[] {
  return [
    { id: "root", component: "Column", children: ["title", "region"] },
    { id: "title", component: "Text", text: `${prefix} region` },
    {
      id: "region",
      component: "Select",
      label: "Region",
      value: { "@path": "/region" },
      options: { "@path": "/regionOptions" },
    },
  ];
}

export const chatRecordings = {
  default: {
    first: recording("chatone", chatModels.first, chatComponents("First")),
    second: recording("chattwo", chatModels.second, chatComponents("Second")),
  },
  error: {
    first: recording("chatone", chatModels.first, chatComponents("First")),
    second: recording(
      "chattwo",
      {
        ...chatModels.second,
        table: {
          state: "error",
          columns: [{ key: "region", label: "Region" }],
          rows: [],
          errorMessage: "Chat table unavailable",
        },
      },
      [
        { id: "root", component: "Column", children: ["title", "table"] },
        { id: "title", component: "Text", text: "Second region" },
        {
          id: "table",
          component: "DataTable",
          label: "Chat table",
          columns: { "@path": "/table/columns" },
          rows: { "@path": "/table/rows" },
          state: { "@path": "/table/state" },
          errorMessage: { "@path": "/table/errorMessage" },
          pageSize: 5,
        },
      ],
    ),
  },
  invalid: {
    first: recording("chatone", chatModels.first, [{ id: "tile", component: "Sparkline", label: "Chat" }]),
    second: recording("chattwo", chatModels.second, chatComponents("Second")),
  },
};

export type ChatRecordingName = keyof typeof chatRecordings;
