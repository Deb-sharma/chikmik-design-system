/* Generated from the TextField contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { textFieldDocs } from "./text-field.docs.js";

const meta: Meta = {
  title: "Components/TextField",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          textFieldDocs.description.use,
          textFieldDocs.description.avoid,
          "Keyboard: " + textFieldDocs.keyboard,
          "Accessibility: " + textFieldDocs.accessibility,
          "A2UI example: " + JSON.stringify(textFieldDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>TextField</h1>
      <p>${textFieldDocs.description.use}</p>
      <p>${textFieldDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${textFieldDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${textFieldDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${textFieldDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${textFieldDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${textFieldDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${textFieldDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(textFieldDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Account name",
  "value": "Northwind",
  "name": "account",
  "type": "text"
},
  render: (args) => html`<chikmik-text-field
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    name=${args.name ?? ""}
    type=${args.type ?? ""}
    placeholder=${args.placeholder ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
  ></chikmik-text-field>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Account name",
  "value": "Northwind",
  "name": "account",
  "type": "text",
  "disabled": true
},
  render: (args) => html`<chikmik-text-field
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    name=${args.name ?? ""}
    type=${args.type ?? ""}
    placeholder=${args.placeholder ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
  ></chikmik-text-field>`,
};

export const Invalid: StoryObj = {
  args: {
  "label": "Account name",
  "value": "",
  "name": "account",
  "type": "text",
  "required": true
},
  render: (args) => html`<chikmik-text-field
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    name=${args.name ?? ""}
    type=${args.type ?? ""}
    placeholder=${args.placeholder ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
    invalid
  ></chikmik-text-field>`,
};
