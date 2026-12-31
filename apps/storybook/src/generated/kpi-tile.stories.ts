/* Generated from the KpiTile contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { kpiTileDocs } from "./kpi-tile.docs.js";

const meta: Meta = {
  title: "Components/KpiTile",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          kpiTileDocs.description.use,
          kpiTileDocs.description.avoid,
          "Keyboard: " + kpiTileDocs.keyboard,
          "Accessibility: " + kpiTileDocs.accessibility,
          "A2UI example: " + JSON.stringify(kpiTileDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>KpiTile</h1>
      <p>${kpiTileDocs.description.use}</p>
      <p>${kpiTileDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${kpiTileDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${kpiTileDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${kpiTileDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${kpiTileDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${kpiTileDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${kpiTileDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(kpiTileDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Ready: StoryObj = {
  args: {
  "label": "Sales",
  "value": "128",
  "state": "ready"
},
  render: (args) => html`<chikmik-kpi-tile
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
  ></chikmik-kpi-tile>`,
};

export const Loading: StoryObj = {
  args: {
  "label": "Sales",
  "value": "128",
  "state": "loading"
},
  render: (args) => html`<chikmik-kpi-tile
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
  ></chikmik-kpi-tile>`,
};

export const Empty: StoryObj = {
  args: {
  "label": "Sales",
  "value": "",
  "state": "empty"
},
  render: (args) => html`<chikmik-kpi-tile
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
  ></chikmik-kpi-tile>`,
};

export const Error: StoryObj = {
  args: {
  "label": "Sales",
  "value": "128",
  "state": "error",
  "errorMessage": "Metric unavailable"
},
  render: (args) => html`<chikmik-kpi-tile
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    state=${args.state ?? ""}
    errorMessage=${args.errorMessage ?? ""}
  ></chikmik-kpi-tile>`,
};
