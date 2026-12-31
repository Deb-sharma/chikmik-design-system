/* Generated from the Checkbox contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { checkboxDocs } from "./checkbox.docs.js";

const meta: Meta = {
  title: "Components/Checkbox",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          checkboxDocs.description.use,
          checkboxDocs.description.avoid,
          "Keyboard: " + checkboxDocs.keyboard,
          "Accessibility: " + checkboxDocs.accessibility,
          "A2UI example: " + JSON.stringify(checkboxDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Checkbox</h1>
      <p>${checkboxDocs.description.use}</p>
      <p>${checkboxDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${checkboxDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${checkboxDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${checkboxDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${checkboxDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${checkboxDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${checkboxDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(checkboxDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Include EMEA",
  "checked": true,
  "name": "emea"
},
  render: (args) => html`<chikmik-checkbox
    label=${args.label ?? ""}
    ?checked=${args.checked ?? false}
    ?disabled=${args.disabled ?? false}
    ?required=${args.required ?? false}
    name=${args.name ?? ""}
  ></chikmik-checkbox>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Include EMEA",
  "checked": true,
  "name": "emea",
  "disabled": true
},
  render: (args) => html`<chikmik-checkbox
    label=${args.label ?? ""}
    ?checked=${args.checked ?? false}
    ?disabled=${args.disabled ?? false}
    ?required=${args.required ?? false}
    name=${args.name ?? ""}
  ></chikmik-checkbox>`,
};
