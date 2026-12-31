/* Generated from the RadioGroup contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { radioGroupDocs } from "./radio-group.docs.js";

const meta: Meta = {
  title: "Components/RadioGroup",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          radioGroupDocs.description.use,
          radioGroupDocs.description.avoid,
          "Keyboard: " + radioGroupDocs.keyboard,
          "Accessibility: " + radioGroupDocs.accessibility,
          "A2UI example: " + JSON.stringify(radioGroupDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>RadioGroup</h1>
      <p>${radioGroupDocs.description.use}</p>
      <p>${radioGroupDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${radioGroupDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${radioGroupDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${radioGroupDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${radioGroupDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${radioGroupDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${radioGroupDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(radioGroupDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Region",
  "value": "emea",
  "name": "region",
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
  render: (args) => html`<chikmik-radio-group
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    .options=${args.options ?? []}
    ?disabled=${args.disabled ?? false}
    ?required=${args.required ?? false}
    name=${args.name ?? ""}
  ></chikmik-radio-group>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Region",
  "value": "emea",
  "name": "region",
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
  render: (args) => html`<chikmik-radio-group
    label=${args.label ?? ""}
    value=${args.value ?? ""}
    .options=${args.options ?? []}
    ?disabled=${args.disabled ?? false}
    ?required=${args.required ?? false}
    name=${args.name ?? ""}
  ></chikmik-radio-group>`,
};
