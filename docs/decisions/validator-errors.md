# Collected validator errors

## Choice

`@chikmik/catalog/validator` collects every schema, id, component, and binding error and rewrites each one to name the payload location and the correction.

## Alternative rejected

Reusing `@a2ui/web_core` `PayloadValidator` messages unchanged. That validator throws on the first failure, and the messages are written for a renderer rather than for a model or host that needs to correct the payload.
