/* Generated from the BarChart contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { barChartDocs } from "./bar-chart.docs.js";

const meta: Meta = {
  title: "Components/BarChart",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          barChartDocs.description.use,
          barChartDocs.description.avoid,
          "Keyboard: " + barChartDocs.keyboard,
          "Accessibility: " + barChartDocs.accessibility,
          "A2UI example: " + JSON.stringify(barChartDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>BarChart</h1>
      <p>${barChartDocs.description.use}</p>
      <p>${barChartDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${barChartDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${barChartDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${barChartDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${barChartDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${barChartDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${barChartDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(barChartDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Ready: StoryObj = {
  args: {
  "title": "Sales by region",
  "values": [
    {
      "x": "EMEA",
      "y": 10
    },
    {
      "x": "AMER",
      "y": 14
    }
  ],
  "state": "ready",
  "tableView": false
},
  render: (args) => html`<chikmik-bar-chart
    title=${args.title ?? ""}
    .values=${args.values ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-bar-chart>`,
};

export const Loading: StoryObj = {
  args: {
  "title": "Sales by region",
  "values": [
    {
      "x": "EMEA",
      "y": 10
    },
    {
      "x": "AMER",
      "y": 14
    }
  ],
  "state": "loading",
  "tableView": false
},
  render: (args) => html`<chikmik-bar-chart
    title=${args.title ?? ""}
    .values=${args.values ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-bar-chart>`,
};

export const Empty: StoryObj = {
  args: {
  "title": "Sales by region",
  "values": [],
  "state": "empty",
  "tableView": false
},
  render: (args) => html`<chikmik-bar-chart
    title=${args.title ?? ""}
    .values=${args.values ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-bar-chart>`,
};

export const Error: StoryObj = {
  args: {
  "title": "Sales by region",
  "values": [
    {
      "x": "EMEA",
      "y": 10
    },
    {
      "x": "AMER",
      "y": 14
    }
  ],
  "state": "error",
  "tableView": false,
  "errorMessage": "Chart unavailable"
},
  render: (args) => html`<chikmik-bar-chart
    title=${args.title ?? ""}
    .values=${args.values ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-bar-chart>`,
};

export const Table: StoryObj = {
  args: {
  "title": "Sales by region",
  "values": [
    {
      "x": "EMEA",
      "y": 10
    },
    {
      "x": "AMER",
      "y": 14
    }
  ],
  "state": "ready",
  "tableView": true
},
  render: (args) => html`<chikmik-bar-chart
    title=${args.title ?? ""}
    .values=${args.values ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-bar-chart>`,
};
