# Eval provider and skip

## Choice

The eval runner calls a model through a small provider contract. The default provider posts to an OpenAI-compatible chat completions API. The key comes from `CHIKMIK_EVAL_API_KEY`. When that variable is unset, the runner prints a skip message and exits 0 so CI can pass without a key.

## Alternative rejected

Hard-coding one vendor SDK, or failing CI when no key is present. A swappable provider keeps later hosts free to change models, and a clean skip keeps catalog evals optional in CI.
