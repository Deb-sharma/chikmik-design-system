# @chikmik/demo

Offline demo host for the Chikmik packages. Recorded A2UI and fictional mock data. Forecast values are mock data, not computed.

## Pages

- `#/sales` sales console with filters, forecast chart, and table
- `#/security` alerts, severity filter, and confirm dialog
- `#/chat` generated screens inside messages as independent surfaces
- `#/report` saved report with layout, snapshot, time, and catalog version; print hides the inspector
- `#/gallery` published components with a theme switch

`/` opens the sales page. The inspector beside each generated screen shows A2UI JSON, data model, events, and the validator result.

## Start

From the repo root:

```bash
npm install
npm run demo
```

Open http://127.0.0.1:4178. Use Default, Loading, Empty, Error, and Invalid to switch recorded states.

Optional live mode:

```bash
CHIKMIK_DEMO_API_KEY=... npm run demo:live
```

The key stays on the local Node server and never reaches the browser. Without a key, live mode stays off and recorded pages still work.

The demo imports public package exports only.
