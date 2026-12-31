/* Generated from the DateRange contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { dateRangeDocs } from "./date-range.docs.js";

const meta: Meta = {
  title: "Components/DateRange",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          dateRangeDocs.description.use,
          dateRangeDocs.description.avoid,
          "Keyboard: " + dateRangeDocs.keyboard,
          "Accessibility: " + dateRangeDocs.accessibility,
          "A2UI example: " + JSON.stringify(dateRangeDocs.a2uiExample),
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html`
    <article>
      <h1>DateRange</h1>
      <p>${dateRangeDocs.description.use}</p>
      <p>${dateRangeDocs.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        ${dateRangeDocs.props.map((prop) => html`<li>${prop.name}: ${prop.description}</li>`)}
      </ul>
      <h2>Events</h2>
      <ul>
        ${dateRangeDocs.events.map((event: { name: string; description: string }) => html`<li>${event.name}: ${event.description}</li>`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        ${dateRangeDocs.tokens.map((token) => html`<li>${token}</li>`)}
      </ul>
      <h2>States</h2>
      <p>${dateRangeDocs.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>${dateRangeDocs.keyboard}</p>
      <h2>Accessibility</h2>
      <p>${dateRangeDocs.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>${JSON.stringify(dateRangeDocs.a2uiExample, null, 2)}</pre>
    </article>
  `,
};

export const Default: StoryObj = {
  args: {
  "label": "Period",
  "start": "2026-07-01",
  "end": "2026-12-31"
},
  render: (args) => html`<chikmik-date-range
    label=${args.label ?? ""}
    start=${args.start ?? ""}
    end=${args.end ?? ""}
    ?disabled=${args.disabled ?? false}
  ></chikmik-date-range>`,
};

export const Disabled: StoryObj = {
  args: {
  "label": "Period",
  "start": "2026-07-01",
  "end": "2026-12-31",
  "disabled": true
},
  render: (args) => html`<chikmik-date-range
    label=${args.label ?? ""}
    start=${args.start ?? ""}
    end=${args.end ?? ""}
    ?disabled=${args.disabled ?? false}
  ></chikmik-date-range>`,
};

export const Empty: StoryObj = {
  args: {
  "label": "Period",
  "start": "",
  "end": ""
},
  render: (args) => html`<chikmik-date-range
    label=${args.label ?? ""}
    start=${args.start ?? ""}
    end=${args.end ?? ""}
    ?disabled=${args.disabled ?? false}
  ></chikmik-date-range>`,
};
