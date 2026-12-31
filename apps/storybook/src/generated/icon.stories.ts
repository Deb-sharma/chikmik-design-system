/* Generated from the Icon contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { iconDocs } from "./icon.docs.js";

const meta: Meta = {
  title: "Components/Icon",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          iconDocs.description.use,
          iconDocs.description.avoid,
          "Keyboard: " + iconDocs.keyboard,
          "Accessibility: " + iconDocs.accessibility,
          "A2UI example: " + JSON.stringify(iconDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Icon</h1>
      <p>${iconDocs.description.use}</p>
      <p>${iconDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${iconDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${iconDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${iconDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${iconDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${iconDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${iconDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(iconDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "name": "search",
  "label": "Search",
  "decorative": false,
  "size": "md"
},
  render: (args) => html`<chikmik-icon
    name=${args.name ?? ""}
    label=${args.label ?? ""}
    ?decorative=${args.decorative ?? false}
    size=${args.size ?? ""}
  ></chikmik-icon>`,
};

export const Decorative: StoryObj = {
  args: {
  "name": "search",
  "label": "Search",
  "decorative": true,
  "size": "md"
},
  render: (args) => html`<chikmik-icon
    name=${args.name ?? ""}
    label=${args.label ?? ""}
    ?decorative=${args.decorative ?? false}
    size=${args.size ?? ""}
  ></chikmik-icon>`,
};
