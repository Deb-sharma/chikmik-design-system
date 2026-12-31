import type { Meta, StoryObj } from "@storybook/web-components-vite";
import reference from "@chikmik/tokens/reference" with { type: "json" };
import type { TokenReferenceRow } from "./token-reference.js";

const rows = reference as TokenReferenceRow[];

function isColor(value: string): boolean {
  return value.startsWith("#");
}

function tableFor(theme: "light" | "dark"): HTMLElement {
  const section = document.createElement("section");
  section.className = "token-surface";
  section.dataset.theme = theme;

  const heading = document.createElement("h2");
  heading.textContent = theme === "light" ? "Light" : "Dark";
  section.append(heading);

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const label of ["Name", "Tier", "Value"]) {
    const th = document.createElement("th");
    th.textContent = label;
    headRow.append(th);
  }
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  for (const row of rows) {
    const value = theme === "light" ? row.light : row.dark;
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    name.textContent = row.name;
    const tier = document.createElement("td");
    tier.textContent = row.tier;
    const valueCell = document.createElement("td");
    if (isColor(value)) {
      const swatch = document.createElement("span");
      swatch.className = "swatch";
      swatch.style.background = value;
      valueCell.append(swatch);
    }
    valueCell.append(document.createTextNode(value));
    tr.append(name, tier, valueCell);
    tbody.append(tr);
  }
  table.append(tbody);
  section.append(table);
  return section;
}

const meta: Meta = {
  title: "Tokens/Reference",
};

export default meta;

export const BothThemes: StoryObj = {
  render: () => {
    const page = document.createElement("div");
    page.className = "token-page";
    const title = document.createElement("h1");
    title.textContent = "Token reference";
    const intro = document.createElement("p");
    intro.textContent =
      "Semantic colors, spacing, and type for both themes. Names, tiers, and resolved values are listed below.";
    const surfaces = document.createElement("div");
    surfaces.className = "token-surfaces";
    surfaces.append(tableFor("light"), tableFor("dark"));
    page.append(title, intro, surfaces);
    return page;
  },
};
