/* Generated from the Row contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { rowDocs } from "./row.docs.js";

const meta: Meta = {
  title: "Components/Row",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          rowDocs.description.use,
          rowDocs.description.avoid,
          "Keyboard: " + rowDocs.keyboard,
          "Accessibility: " + rowDocs.accessibility,
          "A2UI example: " + JSON.stringify(rowDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Row</h1>
      <p>${rowDocs.description.use}</p>
      <p>${rowDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${rowDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${rowDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${rowDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${rowDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${rowDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${rowDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(rowDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "children": [
    "region",
    "period"
  ]
},
  render: () => html`<chikmik-row

  ><chikmik-text text="Section"></chikmik-text></chikmik-row>`,
};
