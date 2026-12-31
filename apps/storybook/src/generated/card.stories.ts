/* Generated from the Card contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { cardDocs } from "./card.docs.js";

const meta: Meta = {
  title: "Components/Card",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          cardDocs.description.use,
          cardDocs.description.avoid,
          "Keyboard: " + cardDocs.keyboard,
          "Accessibility: " + cardDocs.accessibility,
          "A2UI example: " + JSON.stringify(cardDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Card</h1>
      <p>${cardDocs.description.use}</p>
      <p>${cardDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${cardDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${cardDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${cardDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${cardDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${cardDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${cardDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(cardDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "child": "chart"
},
  render: () => html`<chikmik-card

  ><chikmik-text text="Section"></chikmik-text></chikmik-card>`,
};
