import type { ComponentContract } from "../schema.js";

export const columnContract: ComponentContract = {
  name: "Column",
  tag: "chikmik-column",
  description: {
    use: "Use Column to stack page sections in order, such as filters, a chart, and a table.",
    avoid: "Do not use Column for a horizontal filter bar. Use Row when items should sit side by side.",
  },
  props: [
    {
      name: "children",
      type: "childList",
      required: true,
      description: "Component ids stacked from top to bottom.",
      bindable: false,
    },
  ],
  events: [],
  tokens: ["--chikmik-space-md", "--chikmik-font-family-body"],
  states: ["default"],
  examples: [
    {
      title: "Sales page",
      props: { children: ["filters", "chartCard", "tableCard"] },
    },
  ],
};
