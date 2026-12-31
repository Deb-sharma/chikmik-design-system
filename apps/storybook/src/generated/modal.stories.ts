/* Generated from the Modal contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { modalDocs } from "./modal.docs.js";

const meta: Meta = {
  title: "Components/Modal",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          modalDocs.description.use,
          modalDocs.description.avoid,
          "Keyboard: " + modalDocs.keyboard,
          "Accessibility: " + modalDocs.accessibility,
          "A2UI example: " + JSON.stringify(modalDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Modal</h1>
      <p>${modalDocs.description.use}</p>
      <p>${modalDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${modalDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${modalDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${modalDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${modalDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${modalDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${modalDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(modalDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Closed: StoryObj = {
  args: {
  "title": "Edit note",
  "trigger": "openNote",
  "content": "noteForm"
},
  render: (args) => html`<chikmik-modal
    title=${args.title ?? ""}
  ><chikmik-button slot="trigger" label="Open"></chikmik-button><chikmik-text text="Note"></chikmik-text></chikmik-modal>`,
};

export const Open: StoryObj = {
  args: {
  "title": "Edit note",
  "trigger": "openNote",
  "content": "noteForm"
},
  render: (args) => html`<chikmik-modal
    title=${args.title ?? ""}
  ><chikmik-button slot="trigger" label="Open"></chikmik-button><chikmik-text text="Note"></chikmik-text></chikmik-modal>`,
};
