# @chikmik/evals

Golden prompt evals for the Chikmik core catalog. Each YAML prompt declares `must_include`, `must_bind`, and `must_not_include`.

## Run

```bash
npm install
npm run evals
```

If `CHIKMIK_EVAL_API_KEY` is unset, the command prints a skip message and exits 0. CI uses that path.

Optional:

- `CHIKMIK_EVAL_BASE_URL` defaults to `https://api.openai.com/v1`
- `CHIKMIK_EVAL_MODEL` defaults to `gpt-4.1-mini`

See `docs/run-evals.md`.
