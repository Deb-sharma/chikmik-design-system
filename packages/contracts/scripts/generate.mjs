import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { z } from "zod";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repo = path.resolve(root, "../..");

const notes = {
  Select: {
    keyboard: "Tab focuses the labelled select. Arrow keys, typeahead, and Enter change the value.",
    accessibility: "The control is form-associated and uses a visible label. Automated axe checks cover the default labelled state.",
  },
  DateRange: {
    keyboard: "Tab moves between Start and End. Native date fields accept keyboard entry and arrow keys.",
    accessibility: "The group uses a fieldset and legend. Start and End each have a visible label.",
  },
  ForecastChart: {
    keyboard: "Tab reaches the chart or table toggle. The table view exposes the same series as text.",
    accessibility: "Chart colours come from tokens. Tooltips are plain text. A table view is available for the same data.",
  },
  Row: {
    keyboard: "Tab moves through the controls inside the row in document order.",
    accessibility: "The row is a layout container. Child controls keep their own labels.",
  },
  Column: {
    keyboard: "Tab moves through the stacked sections in document order.",
    accessibility: "The column is a layout container. Child sections keep their own names.",
  },
  Card: {
    keyboard: "Tab reaches the content inside the card.",
    accessibility: "The card groups one section on a surface. The child keeps its own accessible name.",
  },
  Text: {
    keyboard: "Text is not interactive.",
    accessibility: "The value is rendered as text.",
  },
  Button: {
    keyboard: "Tab focuses the button. Enter or Space activates it.",
    accessibility: "The visible label is the accessible name. Automated axe checks cover the default labelled state.",
  },
  DataTable: {
    keyboard: "Tab reaches sort buttons and paging buttons. Enter or Space activates them.",
    accessibility: "The table has a label. Cell values are text. Sort state is exposed on column headers.",
  },
  KpiTile: {
    keyboard: "KpiTile is not interactive.",
    accessibility: "The metric label and value are text. Loading, empty, and error states are text.",
  },
  Alert: {
    keyboard: "Alert is not interactive.",
    accessibility: "Status is available as text as well as colour.",
  },
  Checkbox: {
    keyboard: "Tab focuses the checkbox. Space toggles it.",
    accessibility: "The control is form-associated and uses a visible label.",
  },
  RadioGroup: {
    keyboard: "Tab reaches the group. Arrow keys change the selected option.",
    accessibility: "The group has a label. Each option has a visible label.",
  },
  Tabs: {
    keyboard: "Arrow keys, Home, and End move the selected tab.",
    accessibility: "Tabs use the ARIA tabs pattern. The selected tab can be set from data.",
  },
  Modal: {
    keyboard: "Escape closes the dialog. Focus stays inside while it is open and returns to the opener.",
    accessibility: "The dialog requires a title. A model cannot open it without a user action.",
  },
  Form: {
    keyboard: "Tab moves through fields. Enter submits when focus is in a field.",
    accessibility: "Fields keep their labels. Invalid submit shows an error summary.",
  },
  Icon: {
    keyboard: "Icon is not interactive.",
    accessibility: "Decorative icons are hidden from screen readers. Meaningful icons require a label. Models pick a name only.",
  },
  BarChart: {
    keyboard: "Tab reaches the chart or table toggle. The table view exposes the same values as text.",
    accessibility: "Chart colours come from tokens. Tooltips are plain text. A table view is available for the same data.",
  },
  DonutChart: {
    keyboard: "Tab reaches the chart or table toggle. The table view exposes the same values as text.",
    accessibility: "Chart colours come from tokens. Tooltips are plain text. A table view is available for the same data.",
  },
  TextField: {
    keyboard: "Tab focuses the labelled input. Typing updates the value.",
    accessibility: "The control is form-associated and uses a visible label. Automated axe checks cover the default labelled state.",
  },
};

async function loadContracts() {
  const mod = await import(pathToFileURL(path.join(root, "dist/index.js")).href);
  return mod.contracts;
}

function tsType(prop) {
  if (prop.type === "array") {
    if (prop.item === "record") return "Array<Record<string, string | number | boolean>>";
    if (Array.isArray(prop.fields) && prop.fields.length > 0) {
      const fields = prop.fields
        .map((field) => `${field.name}${field.required ? "" : "?"}: ${field.type}`)
        .join("; ");
      return `Array<{ ${fields} }>`;
    }
    return "unknown[]";
  }
  if (prop.type === "childList") return "string[]";
  if (prop.type === "object") return "Record<string, unknown>";
  if (prop.type === "child") return "string";
  return prop.type;
}

function generateTypes(contracts) {
  const blocks = contracts.map((contract) => {
    const typeName = `${contract.name}Props`;
    const fields = contract.props
      .map((prop) => `  ${prop.name}${prop.required ? "" : "?"}: ${tsType(prop)};`)
      .join("\n");
    return `export type ${typeName} = {\n${fields}\n};\n\nexport const ${contract.name[0].toLowerCase()}${contract.name.slice(1)}Props = ${JSON.stringify(
      contract.props.map((prop) => prop.name),
    )} as const;`;
  });
  return `/* Generated from component contracts. Do not edit by hand. */\n\n${blocks.join("\n\n")}\n`;
}

function generateDocs(contract) {
  const extra = notes[contract.name] ?? { keyboard: "", accessibility: "" };
  const payload = {
    ...contract,
    slots: [],
    cssParts: [],
    keyboard: extra.keyboard,
    accessibility: extra.accessibility,
    a2uiExample: {
      id: contract.name[0].toLowerCase() + contract.name.slice(1),
      component: contract.name,
      ...contract.examples[0].props,
    },
  };
  return `/* Generated from the ${contract.name} contract. Do not edit by hand. */
export const ${contract.name[0].toLowerCase()}${contract.name.slice(1)}Docs = ${JSON.stringify(payload, null, 2)} as const;
`;
}

function storyName(state) {
  return state
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
}

function generateStories(contract) {
  const docsName = `${contract.name[0].toLowerCase()}${contract.name.slice(1)}Docs`;
  const example = contract.examples[0].props;
  const bindings = contract.props
    .map((prop) => {
      if (prop.type === "child" || prop.type === "childList") return "";
      if (prop.type === "boolean") return `    ?${prop.name}=\${args.${prop.name} ?? false}`;
      if (prop.type === "array" || prop.type === "object") {
        return `    .${prop.name}=\${args.${prop.name} ?? []}`;
      }
      if (prop.type === "number") return `    .${prop.name}=\${args.${prop.name} ?? 0}`;
      return `    ${prop.name}=\${args.${prop.name} ?? ""}`;
    })
    .filter(Boolean)
    .join("\n");
  const stories = contract.states.map((state) => {
    const args = { ...example };
    if (state === "disabled") args.disabled = true;
    if (state === "empty" && contract.name === "Select") args.options = [];
    if (state === "invalid" && contract.name === "TextField") {
      args.required = true;
      args.value = "";
    }
    if (state === "empty" && contract.name === "DateRange") {
      args.start = "";
      args.end = "";
    }
    if (contract.name === "ForecastChart") {
      args.state = state === "table" ? "ready" : state;
      args.tableView = state === "table";
      if (state === "error") args.errorMessage = "Forecast unavailable";
      if (state === "empty") {
        args.actuals = [];
        args.prediction = [];
        args.lower = [];
        args.upper = [];
      }
    }
    if (contract.name === "DataTable") {
      args.state = state;
      if (state === "empty") args.rows = [];
      if (state === "error") args.errorMessage = "Table unavailable";
    }
    if (contract.name === "KpiTile") {
      args.state = state;
      if (state === "empty") args.value = "";
      if (state === "error") args.errorMessage = "Metric unavailable";
    }
    if (contract.name === "Alert") {
      args.status = state;
    }
    if (contract.name === "Icon" && state === "decorative") args.decorative = true;
    if (contract.name === "BarChart" || contract.name === "DonutChart") {
      args.state = state === "table" ? "ready" : state;
      args.tableView = state === "table";
      if (state === "error") args.errorMessage = "Chart unavailable";
      if (state === "empty") {
        if (contract.name === "BarChart") args.values = [];
        if (contract.name === "DonutChart") args.slices = [];
      }
    }
    const extraAttrs =
      contract.name === "TextField" && state === "invalid" ? "\n    invalid" : "";
    const renderArgs = bindings ? "(args)" : "()";
    const slotted =
      contract.name === "Modal"
        ? `<chikmik-button slot="trigger" label="Open"></chikmik-button><chikmik-text text="Note"></chikmik-text>`
        : contract.name === "Tabs"
          ? `<chikmik-text text="Overview panel"></chikmik-text><chikmik-text text="Details panel"></chikmik-text>`
          : contract.name === "Form"
            ? `<chikmik-text-field label="Account name" name="account" value="Northwind"></chikmik-text-field><chikmik-checkbox label="Include forecast" name="forecast"></chikmik-checkbox>`
            : contract.props.some((prop) => prop.type === "child" || prop.type === "childList")
              ? `<chikmik-text text="Section"></chikmik-text>`
              : "";
    return `export const ${storyName(state)}: StoryObj = {
  args: ${JSON.stringify(args, null, 2)},
  render: ${renderArgs} => html\`<${contract.tag}
${bindings}${extraAttrs}
  >${slotted}</${contract.tag}>\`,
};`;
  });

  return `/* Generated from the ${contract.name} contract. Do not edit by hand. */
import { html } from "lit";
import "@chikmik/elements";
import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { ${docsName} } from "./${contract.tag.replace("chikmik-", "")}.docs.js";

const meta: Meta = {
  title: "Components/${contract.name}",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          ${docsName}.description.use,
          ${docsName}.description.avoid,
          "Keyboard: " + ${docsName}.keyboard,
          "Accessibility: " + ${docsName}.accessibility,
          "A2UI example: " + JSON.stringify(${docsName}.a2uiExample),
        ].join("\\n\\n"),
      },
    },
  },
};

export default meta;

export const ContractDocs: StoryObj = {
  render: () => html\`
    <article>
      <h1>${contract.name}</h1>
      <p>\${${docsName}.description.use}</p>
      <p>\${${docsName}.description.avoid}</p>
      <h2>Props</h2>
      <ul>
        \${${docsName}.props.map((prop) => html\`<li>\${prop.name}: \${prop.description}</li>\`)}
      </ul>
      <h2>Events</h2>
      <ul>
        \${${docsName}.events.map((event: { name: string; description: string }) => html\`<li>\${event.name}: \${event.description}</li>\`)}
      </ul>
      <h2>Tokens</h2>
      <ul>
        \${${docsName}.tokens.map((token) => html\`<li>\${token}</li>\`)}
      </ul>
      <h2>States</h2>
      <p>\${${docsName}.states.join(", ")}</p>
      <h2>Keyboard</h2>
      <p>\${${docsName}.keyboard}</p>
      <h2>Accessibility</h2>
      <p>\${${docsName}.accessibility}</p>
      <h2>A2UI example</h2>
      <pre>\${JSON.stringify(${docsName}.a2uiExample, null, 2)}</pre>
    </article>
  \`,
};

${stories.join("\n\n")}
`;
}

function zodForField(field) {
  const schema =
    field.type === "number" ? z.number() : field.type === "boolean" ? z.boolean() : z.string();
  return field.required ? schema : schema.optional();
}

function zodForArrayItems(prop) {
  if (prop.item === "record") {
    return z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]));
  }
  if (Array.isArray(prop.fields) && prop.fields.length > 0) {
    const shape = {};
    for (const field of prop.fields) {
      shape[field.name] = zodForField(field);
    }
    return z.object(shape).strict();
  }
  return z.unknown();
}

function zodForProp(prop) {
  let schema =
    prop.type === "string"
      ? z.string()
      : prop.type === "number"
        ? z.number()
        : prop.type === "boolean"
          ? z.boolean()
          : prop.type === "array"
            ? z.array(zodForArrayItems(prop))
            : prop.type === "childList"
              ? z.union([
                  z.array(z.string()),
                  z.object({ componentId: z.string(), path: z.string() }),
                ])
              : prop.type === "child"
                ? z.string()
                : z.record(z.string(), z.unknown());
  if (prop.bindable) {
    schema = z.union([schema, z.object({ "@path": z.string() })]);
  }
  if (!prop.required) schema = schema.optional();
  return schema.describe(prop.description);
}

function generateCatalog(contracts, catalogId) {
  const components = {};
  for (const contract of contracts) {
    const shape = {
      id: z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*$/),
      component: z.literal(contract.name),
    };
    for (const prop of contract.props) {
      if (contract.name === "TextField" && prop.name === "type") {
        shape[prop.name] = z.enum(["text", "email", "password", "search"]).describe(prop.description);
        if (!prop.required) shape[prop.name] = shape[prop.name].optional();
        continue;
      }
      if (contract.name === "Button" && prop.name === "type") {
        shape[prop.name] = z.enum(["button", "submit", "reset"]).describe(prop.description);
        if (!prop.required) shape[prop.name] = shape[prop.name].optional();
        continue;
      }
      if (contract.name === "Icon" && prop.name === "name") {
        shape[prop.name] = z
          .enum([
            "search",
            "close",
            "check",
            "alert",
            "info",
            "calendar",
            "chevronUp",
            "chevronDown",
            "chevronLeft",
            "chevronRight",
            "download",
            "refresh",
            "filter",
            "user",
            "shield",
          ])
          .describe(prop.description);
        continue;
      }
      shape[prop.name] = zodForProp(prop);
    }
    const json = z.toJSONSchema(z.object(shape).strict());
    const definition = { ...json };
    delete definition.$schema;
    components[contract.name] = {
      ...definition,
      description: `${contract.description.use} ${contract.description.avoid}`,
    };
  }
  return {
    $id: catalogId,
    protocolVersion: "1.0",
    title: "Chikmik core catalog",
    description: "Self-contained Chikmik core catalog.",
    components,
    $defs: {
      ComponentId: { type: "string", pattern: "^[A-Za-z_][A-Za-z0-9_]*$" },
      DynamicValue: {
        anyOf: [
          { type: "string" },
          { type: "number" },
          { type: "boolean" },
          { type: "object", properties: { "@path": { type: "string" } }, required: ["@path"] },
        ],
      },
      anyComponent: {
        oneOf: contracts.map((contract) => ({ $ref: `#/components/${contract.name}` })),
      },
    },
  };
}

async function main() {
  const contracts = await loadContracts();
  await mkdir(path.join(root, "src/generated"), { recursive: true });
  await mkdir(path.join(repo, "apps/storybook/src/generated"), { recursive: true });
  await mkdir(path.join(repo, "packages/catalog/generated"), { recursive: true });
  await mkdir(path.join(repo, "packages/catalog/src/generated"), { recursive: true });

  await writeFile(path.join(root, "src/generated/types.ts"), generateTypes(contracts));
  for (const contract of contracts) {
    const stem = contract.tag.replace("chikmik-", "");
    await writeFile(path.join(repo, "apps/storybook/src/generated", `${stem}.docs.ts`), generateDocs(contract));
    await writeFile(
      path.join(repo, "apps/storybook/src/generated", `${stem}.stories.ts`),
      generateStories(contract),
    );
  }

  const catalogIdSource = await import("node:fs/promises").then((fs) =>
    fs.readFile(path.join(repo, "packages/catalog/src/catalog-id.ts"), "utf8"),
  );
  const catalogIdMatch = catalogIdSource.match(/CATALOG_ID = "([^"]+)"/);
  if (!catalogIdMatch) throw new Error("catalogId module is missing CATALOG_ID");
  const catalogId = catalogIdMatch[1];
  const catalog = generateCatalog(contracts, catalogId);
  const catalogJson = `${JSON.stringify(catalog, null, 2)}\n`;
  await writeFile(path.join(repo, "packages/catalog/generated/core.catalog.json"), catalogJson);
  await writeFile(path.join(repo, "packages/catalog/src/generated/core.catalog.json"), catalogJson);
  await writeFile(
    path.join(root, "generated-manifest.json"),
    `${JSON.stringify({ catalogId, components: contracts.map((c) => c.name) }, null, 2)}\n`,
  );
}

await main();
