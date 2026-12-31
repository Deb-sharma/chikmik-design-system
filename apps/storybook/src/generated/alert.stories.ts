/* Generated from the Alert contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { alertDocs } from "./alert.docs.js";

const meta: Meta = {
  title: "Components/Alert",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          alertDocs.description.use,
          alertDocs.description.avoid,
          "Keyboard: " + alertDocs.keyboard,
          "Accessibility: " + alertDocs.accessibility,
          "A2UI example: " + JSON.stringify(alertDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>Alert</h1>
      <p>${alertDocs.description.use}</p>
      <p>${alertDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${alertDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${alertDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${alertDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${alertDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${alertDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${alertDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(alertDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Info: StoryObj = {
  args: {
  "status": "info",
  "message": "Could not save the report."
},
  render: (args) => html`<chikmik-alert
    status=${args.status ?? ""}
    message=${args.message ?? ""}
  ></chikmik-alert>`,
};

export const Success: StoryObj = {
  args: {
  "status": "success",
  "message": "Could not save the report."
},
  render: (args) => html`<chikmik-alert
    status=${args.status ?? ""}
    message=${args.message ?? ""}
  ></chikmik-alert>`,
};

export const Warning: StoryObj = {
  args: {
  "status": "warning",
  "message": "Could not save the report."
},
  render: (args) => html`<chikmik-alert
    status=${args.status ?? ""}
    message=${args.message ?? ""}
  ></chikmik-alert>`,
};

export const Danger: StoryObj = {
  args: {
  "status": "danger",
  "message": "Could not save the report."
},
  render: (args) => html`<chikmik-alert
    status=${args.status ?? ""}
    message=${args.message ?? ""}
  ></chikmik-alert>`,
};
