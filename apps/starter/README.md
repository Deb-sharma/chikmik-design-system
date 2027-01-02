# @chikmik/starter

Vanilla product form that uses public Chikmik package exports only. It does not import the catalog, demo, or A2UI.

## Start

From the repo root:

```bash
npm install
npm run starter
```

Open [http://127.0.0.1:4179](http://127.0.0.1:4179).

The page imports `@chikmik/tokens/css` and per-component element entries, sets `data-theme`, and submits a Form with TextField, Select, and Checkbox. Required fields show the Form error summary.

## Build

```bash
npm run build -w @chikmik/starter
```
