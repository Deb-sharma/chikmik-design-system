# Write contract descriptions for an LLM

A model chooses components from the contract description. Write that description so the choice is obvious.

- In `use`, name the job and a concrete example. "Use Select when a person must choose one value from a short labelled list, such as a region or status filter."
- In `avoid`, name the nearby wrong choice. "Do not use Select for free text, multi-select, or a date range. Use DateRange for start and end dates."
- Keep prop descriptions about meaning, not implementation. Say "Currently selected option value", not "the value property".
- List every state the component can show, including loading, empty, error, and insufficient-history when they apply.
- Put mock or host-provided data in examples. Do not imply that a chart computes a forecast.

After editing a contract, run `npm run generate -w @chikmik/contracts` so Storybook and the catalog pick up the new wording.
