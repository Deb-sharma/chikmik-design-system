/* Generated from the DataTable contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { dataTableDocs } from "./data-table.docs.js";

const meta: Meta = {
  title: "Components/DataTable",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          dataTableDocs.description.use,
          dataTableDocs.description.avoid,
          "Keyboard: " + dataTableDocs.keyboard,
          "Accessibility: " + dataTableDocs.accessibility,
          "A2UI example: " + JSON.stringify(dataTableDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>DataTable</h1>
      <p>${dataTableDocs.description.use}</p>
      <p>${dataTableDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${dataTableDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${dataTableDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${dataTableDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${dataTableDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${dataTableDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${dataTableDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(dataTableDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Ready: StoryObj = {
  args: {
  "label": "Monthly sales",
  "columns": [
    {
      "key": "month",
      "label": "Month"
    },
    {
      "key": "sales",
      "label": "Sales"
    }
  ],
  "rows": [
    {
      "month": "Jan",
      "sales": "10"
    },
    {
      "month": "Feb",
      "sales": "12"
    }
  ],
  "state": "ready",
  "pageSize": 5
},
  render: (args) => html`<chikmik-data-table
    label=${args.label ?? ""}
    .columns=${args.columns ?? []}
    .rows=${args.rows ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    .pageSize=${args.pageSize ?? 0}
  ></chikmik-data-table>`,
};

export const Loading: StoryObj = {
  args: {
  "label": "Monthly sales",
  "columns": [
    {
      "key": "month",
      "label": "Month"
    },
    {
      "key": "sales",
      "label": "Sales"
    }
  ],
  "rows": [
    {
      "month": "Jan",
      "sales": "10"
    },
    {
      "month": "Feb",
      "sales": "12"
    }
  ],
  "state": "loading",
  "pageSize": 5
},
  render: (args) => html`<chikmik-data-table
    label=${args.label ?? ""}
    .columns=${args.columns ?? []}
    .rows=${args.rows ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    .pageSize=${args.pageSize ?? 0}
  ></chikmik-data-table>`,
};

export const Empty: StoryObj = {
  args: {
  "label": "Monthly sales",
  "columns": [
    {
      "key": "month",
      "label": "Month"
    },
    {
      "key": "sales",
      "label": "Sales"
    }
  ],
  "rows": [],
  "state": "empty",
  "pageSize": 5
},
  render: (args) => html`<chikmik-data-table
    label=${args.label ?? ""}
    .columns=${args.columns ?? []}
    .rows=${args.rows ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    .pageSize=${args.pageSize ?? 0}
  ></chikmik-data-table>`,
};

export const Error: StoryObj = {
  args: {
  "label": "Monthly sales",
  "columns": [
    {
      "key": "month",
      "label": "Month"
    },
    {
      "key": "sales",
      "label": "Sales"
    }
  ],
  "rows": [
    {
      "month": "Jan",
      "sales": "10"
    },
    {
      "month": "Feb",
      "sales": "12"
    }
  ],
  "state": "error",
  "pageSize": 5,
  "errorMessage": "Table unavailable"
},
  render: (args) => html`<chikmik-data-table
    label=${args.label ?? ""}
    .columns=${args.columns ?? []}
    .rows=${args.rows ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    .pageSize=${args.pageSize ?? 0}
  ></chikmik-data-table>`,
};
