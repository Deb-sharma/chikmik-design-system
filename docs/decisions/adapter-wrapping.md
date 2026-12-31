# Adapter wrapping

## Choice

Lit elements stay A2UI-free. Catalog adapters wrap those elements, map catalog props onto element properties, and forward events to the host.

## Alternative rejected

Implementing each component as `A2uiLitElement`. Hosts must be able to use `@chikmik/elements` without A2UI or an LLM.
