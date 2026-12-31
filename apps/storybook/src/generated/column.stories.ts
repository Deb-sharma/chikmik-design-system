/* Generated from the Column contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { columnDocs } from "./column.docs.js";

const meta: Meta = {
  title: "Components/Column",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          columnDocs.description.use,
          columnDocs.description.avoid,
          "Keyboard: " + columnDocs.keyboard,
          "Accessibility: " + columnDocs.accessibility,
          "A2UI example: " + JSON.stringify(columnDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Column</h1>
      <p>${columnDocs.description.use}</p>
      <p>${columnDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${columnDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${columnDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${columnDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${columnDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${columnDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${columnDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(columnDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "children": [
    "filters",
    "chartCard",
    "tableCard"
  ]
},
  render: () => html`<chikmik-column

  ><chikmik-text text="Section"></chikmik-text></chikmik-column>`,
};
