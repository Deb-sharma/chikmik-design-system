/* Generated from the Tabs contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { tabsDocs } from "./tabs.docs.js";

const meta: Meta = {
  title: "Components/Tabs",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          tabsDocs.description.use,
          tabsDocs.description.avoid,
          "Keyboard: " + tabsDocs.keyboard,
          "Accessibility: " + tabsDocs.accessibility,
          "A2UI example: " + JSON.stringify(tabsDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Tabs</h1>
      <p>${tabsDocs.description.use}</p>
      <p>${tabsDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${tabsDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${tabsDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${tabsDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${tabsDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${tabsDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${tabsDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(tabsDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Sales views",
  "selected": "overview",
  "tabs": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "details",
      "label": "Details"
    }
  ],
  "children": [
    "overviewPanel",
    "detailsPanel"
  ]
},
  render: (args) => html`<chikmik-tabs
    label=${args.label ?? ""}
    selected=${args.selected ?? ""}
    .tabs=${args.tabs ?? []}
  ><chikmik-text text="Overview panel"></chikmik-text><chikmik-text text="Details panel"></chikmik-text></chikmik-tabs>`,
};
