/* Generated from the Text contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { textDocs } from "./text.docs.js";

const meta: Meta = {
  title: "Components/Text",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          textDocs.description.use,
          textDocs.description.avoid,
          "Keyboard: " + textDocs.keyboard,
          "Accessibility: " + textDocs.accessibility,
          "A2UI example: " + JSON.stringify(textDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Text</h1>
      <p>${textDocs.description.use}</p>
      <p>${textDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${textDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${textDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${textDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${textDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${textDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${textDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(textDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "text": "Sales"
},
  render: (args) => html`<chikmik-text
    text=${args.text ?? ""}
  ></chikmik-text>`,
};
