/* Generated from the Select contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { selectDocs } from "./select.docs.js";

const meta: Meta = {
  title: "Components/Select",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          selectDocs.description.use,
          selectDocs.description.avoid,
          "Keyboard: " + selectDocs.keyboard,
          "Accessibility: " + selectDocs.accessibility,
          "A2UI example: " + JSON.stringify(selectDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Select</h1>
      <p>${selectDocs.description.use}</p>
      <p>${selectDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${selectDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${selectDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${selectDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${selectDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${selectDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${selectDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(selectDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Region",
  "value": "emea",
  "options": [
    {
      "value": "emea",
      "label": "EMEA"
    },
    {
      "value": "amer",
      "label": "AMER"
    }
  ]
},
  render: (args) => html`<chikmik-select
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    .options=${args.options ?? []}
    name=${args.name ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
  ></chikmik-select>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Region",
  "value": "emea",
  "options": [
    {
      "value": "emea",
      "label": "EMEA"
    },
    {
      "value": "amer",
      "label": "AMER"
    }
  ],
  "disabled": true
},
  render: (args) => html`<chikmik-select
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    .options=${args.options ?? []}
    name=${args.name ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
  ></chikmik-select>`,
};

export const Empty: StoryObj = {
  args: {
  "label": "Region",
  "value": "emea",
  "options": []
},
  render: (args) => html`<chikmik-select
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    .options=${args.options ?? []}
    name=${args.name ?? ""}
    ?required=${args.required ?? false}
    ?disabled=${args.disabled ?? false}
  ></chikmik-select>`,
};
