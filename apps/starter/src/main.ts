import "@chikmik/tokens/css";
import "@chikmik/elements/button";
import "@chikmik/elements/checkbox";
import "@chikmik/elements/form";
import "@chikmik/elements/select";
import "@chikmik/elements/text-field";
import "./styles.css";

const app = document.querySelector("#app")!;

const heading = document.createElement("h1");
heading.textContent = "Account form";

const theme = document.createElement("button");
theme.type = "button";
theme.id = "theme-toggle";
theme.textContent = "Switch to dark theme";
theme.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  theme.textContent = next === "dark" ? "Switch to light theme" : "Switch to dark theme";
});

const form = document.createElement("chikmik-form") as HTMLElement & { label: string };
form.label = "Account";

const account = document.createElement("chikmik-text-field") as HTMLElement & {
  label: string;
  name: string;
  required: boolean;
};
account.label = "Account name";
account.name = "account";
account.required = true;

const region = document.createElement("chikmik-select") as HTMLElement & {
  label: string;
  name: string;
  value: string;
  required: boolean;
  options: Array<{ value: string; label: string }>;
};
region.label = "Region";
region.name = "region";
region.required = true;
region.options = [
  { value: "", label: "Choose a region" },
  { value: "emea", label: "EMEA" },
  { value: "amer", label: "AMER" },
];

const forecast = document.createElement("chikmik-checkbox") as HTMLElement & {
  label: string;
  name: string;
};
forecast.label = "Include forecast";
forecast.name = "forecast";

const result = document.createElement("p");
result.id = "result";
result.textContent = "Submit the form to see the collected values.";

form.append(account, region, forecast);
form.addEventListener("submit", (event) => {
  const values = (event as unknown as CustomEvent<{ values: Record<string, string> }>).detail.values;
  result.textContent = `Submitted ${values.account} in ${values.region}.`;
});

app.append(heading, theme, form, result);
