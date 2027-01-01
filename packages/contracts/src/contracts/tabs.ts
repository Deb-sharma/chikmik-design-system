import type { ComponentContract } from "../schema.js";

export const tabsContract: ComponentContract = {
  name: "Tabs",
  tag: "chikmik-tabs",
  description: {
    use: "Use Tabs to switch among related panels, such as sales overview and details.",
    avoid: "Do not use Tabs as page navigation or to stack every section at once. Use Column for a single page.",
  },
  props: [
    { name: "label", type: "string", required: true, description: "Accessible name for the tab list.", bindable: true },
    { name: "selected", type: "string", required: false, description: "Selected tab id.", bindable: true },
    {
      name: "tabs",
      type: "array",
      required: true,
      description: "Tabs as { id, label }.",
      bindable: true,
      fields: [
        { name: "id", type: "string", required: true },
        { name: "label", type: "string", required: true },
      ],
    },
    { name: "children", type: "childList", required: true, description: "Panel component ids in tab order.", bindable: false },
  ],
  events: [{ name: "change", description: "Fires when the selected tab changes.", detail: "{ selected: string }" }],
  tokens: [
    "--chikmik-color-text-primary",
    "--chikmik-color-border-default",
    "--chikmik-focus-ring",
    "--chikmik-space-sm",
    "--chikmik-font-family-body",
  ],
  states: ["default"],
  examples: [
    {
      title: "Sales tabs",
      props: {
        label: "Sales views",
        selected: "overview",
        tabs: [
          { id: "overview", label: "Overview" },
          { id: "details", label: "Details" },
        ],
        children: ["overviewPanel", "detailsPanel"],
      },
    },
  ],
};
