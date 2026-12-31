# Demo live-mode key

## Choice

Optional live mode reads `CHIKMIK_DEMO_API_KEY` on a local Node server. The browser posts prompts to that server. The key never enters Vite env injection or client bundles. Without a key, live mode stays off.

## Alternative rejected

Putting the model key in the browser, or requiring a key for the default demo. Recorded pages must work offline.
