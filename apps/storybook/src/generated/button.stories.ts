/* Generated from the Button contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { buttonDocs } from "./button.docs.js";

const meta: Meta = {
  title: "Components/Button",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          buttonDocs.description.use,
          buttonDocs.description.avoid,
          "Keyboard: " + buttonDocs.keyboard,
          "Accessibility: " + buttonDocs.accessibility,
          "A2UI example: " + JSON.stringify(buttonDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Button</h1>
      <p>${buttonDocs.description.use}</p>
      <p>${buttonDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${buttonDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${buttonDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${buttonDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${buttonDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${buttonDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${buttonDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(buttonDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Apply"
},
  render: (args) => html`<chikmik-button
    label=${args.label ?? ""}
    type=${args.type ?? ""}
    ?disabled=${args.disabled ?? false}
  ></chikmik-button>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Apply",
  "disabled": true
},
  render: (args) => html`<chikmik-button
    label=${args.label ?? ""}
    type=${args.type ?? ""}
    ?disabled=${args.disabled ?? false}
  ></chikmik-button>`,
};
