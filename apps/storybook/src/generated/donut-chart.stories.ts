/* Generated from the DonutChart contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { donutChartDocs } from "./donut-chart.docs.js";

const meta: Meta = {
  title: "Components/DonutChart",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          donutChartDocs.description.use,
          donutChartDocs.description.avoid,
          "Keyboard: " + donutChartDocs.keyboard,
          "Accessibility: " + donutChartDocs.accessibility,
          "A2UI example: " + JSON.stringify(donutChartDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>DonutChart</h1>
      <p>${donutChartDocs.description.use}</p>
      <p>${donutChartDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${donutChartDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${donutChartDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${donutChartDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${donutChartDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${donutChartDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${donutChartDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(donutChartDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Ready: StoryObj = {
  args: {
  "title": "Sales share",
  "slices": [
    {
      "label": "EMEA",
      "value": 10
    },
    {
      "label": "AMER",
      "value": 14
    }
  ],
  "state": "ready",
  "tableView": false
},
  render: (args) => html`<chikmik-donut-chart
    title=${args.title ?? ""}
    .slices=${args.slices ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-donut-chart>`,
};

export const Loading: StoryObj = {
  args: {
  "title": "Sales share",
  "slices": [
    {
      "label": "EMEA",
      "value": 10
    },
    {
      "label": "AMER",
      "value": 14
    }
  ],
  "state": "loading",
  "tableView": false
},
  render: (args) => html`<chikmik-donut-chart
    title=${args.title ?? ""}
    .slices=${args.slices ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-donut-chart>`,
};

export const Empty: StoryObj = {
  args: {
  "title": "Sales share",
  "slices": [],
  "state": "empty",
  "tableView": false
},
  render: (args) => html`<chikmik-donut-chart
    title=${args.title ?? ""}
    .slices=${args.slices ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-donut-chart>`,
};

export const Error: StoryObj = {
  args: {
  "title": "Sales share",
  "slices": [
    {
      "label": "EMEA",
      "value": 10
    },
    {
      "label": "AMER",
      "value": 14
    }
  ],
  "state": "error",
  "tableView": false,
  "errorMessage": "Chart unavailable"
},
  render: (args) => html`<chikmik-donut-chart
    title=${args.title ?? ""}
    .slices=${args.slices ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-donut-chart>`,
};

export const Table: StoryObj = {
  args: {
  "title": "Sales share",
  "slices": [
    {
      "label": "EMEA",
      "value": 10
    },
    {
      "label": "AMER",
      "value": 14
    }
  ],
  "state": "ready",
  "tableView": true
},
  render: (args) => html`<chikmik-donut-chart
    title=${args.title ?? ""}
    .slices=${args.slices ?? []}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-donut-chart>`,
};
