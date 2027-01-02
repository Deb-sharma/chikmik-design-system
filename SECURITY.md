# Security

## Supported versions

Security fixes land on the latest published `0.x` libraries and on `main`.

## Report a vulnerability

Do not open a public issue for a security report.

Use GitHub private vulnerability reporting on [Deb-sharma/chikmik-design-system](https://github.com/Deb-sharma/chikmik-design-system/security/advisories/new). Include:

- The affected package and version
- The impact
- Steps to reproduce
- Any suggested fix

We will acknowledge the report and keep the discussion private until a fix is published.

## Scope notes

- Elements render host data as text. Do not pass markup into component properties.
- The catalog validator rejects unknown components and unresolved bindings. Hosts must still treat model output as untrusted until validation succeeds.
- Demo live mode keeps the model key on a local Node server. The key must not enter a browser bundle.
