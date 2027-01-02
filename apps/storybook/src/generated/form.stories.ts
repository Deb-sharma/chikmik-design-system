/* Generated from the Form contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { formDocs } from "./form.docs.js";

const meta: Meta = {
  title: "Components/Form",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          formDocs.description.use,
          formDocs.description.avoid,
          "Keyboard: " + formDocs.keyboard,
          "Accessibility: " + formDocs.accessibility,
          "A2UI example: " + JSON.stringify(formDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Form</h1>
      <p>${formDocs.description.use}</p>
      <p>${formDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${formDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${formDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${formDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${formDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${formDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${formDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(formDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Filters",
  "children": [
    "region",
    "apply"
  ]
},
  render: (args) => html`<chikmik-form
    label=${args.label ?? ""}
  ><chikmik-text-field label="Account name" name="account" value="Northwind"></chikmik-text-field><chikmik-checkbox label="Include forecast" name="forecast"></chikmik-checkbox></chikmik-form>`,
};

export const Invalid: StoryObj = {
  args: {
  "label": "Filters",
  "children": [
    "region",
    "apply"
  ]
},
  render: (args) => html`<chikmik-form
    label=${args.label ?? ""}
  ><chikmik-text-field label="Account name" name="account" value="Northwind"></chikmik-text-field><chikmik-checkbox label="Include forecast" name="forecast"></chikmik-checkbox></chikmik-form>`,
};
