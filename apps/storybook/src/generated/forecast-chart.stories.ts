/* Generated from the ForecastChart contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { forecastChartDocs } from "./forecast-chart.docs.js";

const meta: Meta = {
  title: "Components/ForecastChart",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          forecastChartDocs.description.use,
          forecastChartDocs.description.avoid,
          "Keyboard: " + forecastChartDocs.keyboard,
          "Accessibility: " + forecastChartDocs.accessibility,
          "A2UI example: " + JSON.stringify(forecastChartDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>ForecastChart</h1>
      <p>${forecastChartDocs.description.use}</p>
      <p>${forecastChartDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${forecastChartDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${forecastChartDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${forecastChartDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${forecastChartDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${forecastChartDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${forecastChartDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(forecastChartDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Ready: StoryObj = {
  args: {
  "title": "Sales",
  "state": "ready",
  "actuals": [
    {
      "x": "Jan",
      "y": 12
    }
  ],
  "prediction": [
    {
      "x": "Feb",
      "y": 14
    }
  ],
  "lower": [
    {
      "x": "Feb",
      "y": 11
    }
  ],
  "upper": [
    {
      "x": "Feb",
      "y": 17
    }
  ],
  "tableView": false
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};

export const Loading: StoryObj = {
  args: {
  "title": "Sales",
  "state": "loading",
  "actuals": [
    {
      "x": "Jan",
      "y": 12
    }
  ],
  "prediction": [
    {
      "x": "Feb",
      "y": 14
    }
  ],
  "lower": [
    {
      "x": "Feb",
      "y": 11
    }
  ],
  "upper": [
    {
      "x": "Feb",
      "y": 17
    }
  ],
  "tableView": false
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};

export const Empty: StoryObj = {
  args: {
  "title": "Sales",
  "state": "empty",
  "actuals": [],
  "prediction": [],
  "lower": [],
  "upper": [],
  "tableView": false
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};

export const Error: StoryObj = {
  args: {
  "title": "Sales",
  "state": "error",
  "actuals": [
    {
      "x": "Jan",
      "y": 12
    }
  ],
  "prediction": [
    {
      "x": "Feb",
      "y": 14
    }
  ],
  "lower": [
    {
      "x": "Feb",
      "y": 11
    }
  ],
  "upper": [
    {
      "x": "Feb",
      "y": 17
    }
  ],
  "tableView": false,
  "errorMessage": "Forecast unavailable"
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};

export const InsufficientHistory: StoryObj = {
  args: {
  "title": "Sales",
  "state": "insufficient-history",
  "actuals": [
    {
      "x": "Jan",
      "y": 12
    }
  ],
  "prediction": [
    {
      "x": "Feb",
      "y": 14
    }
  ],
  "lower": [
    {
      "x": "Feb",
      "y": 11
    }
  ],
  "upper": [
    {
      "x": "Feb",
      "y": 17
    }
  ],
  "tableView": false
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};

export const Table: StoryObj = {
  args: {
  "title": "Sales",
  "state": "ready",
  "actuals": [
    {
      "x": "Jan",
      "y": 12
    }
  ],
  "prediction": [
    {
      "x": "Feb",
      "y": 14
    }
  ],
  "lower": [
    {
      "x": "Feb",
      "y": 11
    }
  ],
  "upper": [
    {
      "x": "Feb",
      "y": 17
    }
  ],
  "tableView": true
},
  render: (args) => html`<chikmik-forecast-chart
    title=${args.title ?? ""}
    state=${args.state ?? ""}
    .actuals=${args.actuals ?? []}
    .prediction=${args.prediction ?? []}
    .lower=${args.lower ?? []}
    .upper=${args.upper ?? []}
    errorMessage=${args.errorMessage ?? ""}
    ?tableView=${args.tableView ?? false}
  ></chikmik-forecast-chart>`,
};
