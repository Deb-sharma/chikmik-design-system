import "@chikmik/elements";

type Host = HTMLElement & Record<string, unknown>;

function el(tag: string, props: Record<string, unknown> = {}, children: Node[] = []): Host {
  const node = document.createElement(tag) as Host;
  for (const [key, value] of Object.entries(props)) node[key] = value;
  node.append(...children);
  return node;
}

export function renderGallery(host: HTMLElement): void {
  host.replaceChildren();
  const wrap = document.createElement("div");
  wrap.id = "gallery";
  wrap.dataset.theme = "light";

  const heading = document.createElement("h1");
  heading.textContent = "Component gallery";
  const theme = document.createElement("button");
  theme.type = "button";
  theme.id = "gallery-theme";
  theme.textContent = "Switch to dark theme";
  theme.addEventListener("click", () => {
    const next = wrap.dataset.theme === "dark" ? "light" : "dark";
    wrap.dataset.theme = next;
    theme.textContent = next === "dark" ? "Switch to light theme" : "Switch to dark theme";
  });

  const months = [
    { x: "Jul", y: 10 },
    { x: "Aug", y: 11 },
    { x: "Sep", y: 12 },
  ];
  const prediction = [
    { x: "Oct", y: 13 },
    { x: "Nov", y: 14 },
  ];

  const modalTrigger = el("chikmik-button", { label: "Open gallery dialog" });
  modalTrigger.setAttribute("slot", "trigger");
  const modalBody = el("chikmik-text", { text: "Fictional gallery dialog" });

  const formSelect = el("chikmik-select", {
    label: "Gallery region",
    name: "region",
    value: "emea",
    options: [
      { value: "emea", label: "EMEA" },
      { value: "amer", label: "AMER" },
    ],
  });

  wrap.append(
    heading,
    theme,
    el("chikmik-text", { text: "Published core components" }),
    el("chikmik-row", {}, [
      el("chikmik-select", {
        label: "Region",
        value: "emea",
        options: [
          { value: "emea", label: "EMEA" },
          { value: "amer", label: "AMER" },
        ],
      }),
      el("chikmik-text-field", { label: "Account name", name: "account", value: "Northwind" }),
      el("chikmik-date-range", { label: "Range", start: "2026-07-01", end: "2026-12-31" }),
      el("chikmik-checkbox", { label: "Include forecast", checked: true }),
      el("chikmik-button", { label: "Gallery action" }),
      el("chikmik-icon", { name: "search", label: "Search" }),
    ]),
    el("chikmik-column", {}, [
      el("chikmik-kpi-tile", { label: "Open alerts", value: "2" }),
      el("chikmik-alert", { status: "info", message: "Fictional gallery status" }),
      el("chikmik-radio-group", {
        label: "Severity",
        value: "high",
        options: [
          { value: "high", label: "High" },
          { value: "low", label: "Low" },
        ],
      }),
      el("chikmik-tabs", {
        label: "Gallery tabs",
        selected: "one",
        tabs: [
          { id: "one", label: "Overview" },
          { id: "two", label: "Details" },
        ],
      }),
    ]),
    el("chikmik-card", {}, [
      el("chikmik-data-table", {
        label: "Gallery table",
        columns: [
          { key: "month", label: "Month" },
          { key: "sales", label: "Sales" },
        ],
        rows: months.map((point) => ({ month: point.x, sales: String(point.y) })),
        state: "ready",
        pageSize: 5,
      }),
    ]),
    el("chikmik-forecast-chart", {
      title: "Gallery forecast",
      state: "ready",
      actuals: months,
      prediction,
      lower: prediction.map((point) => ({ x: point.x, y: point.y - 1 })),
      upper: prediction.map((point) => ({ x: point.x, y: point.y + 1 })),
    }),
    el("chikmik-bar-chart", { title: "Gallery bars", values: months, state: "ready" }),
    el("chikmik-donut-chart", {
      title: "Gallery share",
      slices: [
        { label: "EMEA", value: 6 },
        { label: "AMER", value: 4 },
      ],
      state: "ready",
    }),
    el("chikmik-form", { label: "Gallery form" }, [formSelect]),
    el("chikmik-modal", { title: "Gallery dialog" }, [modalTrigger, modalBody]),
  );
  host.append(wrap);
}
