# Security Policy

## Scope

DevKit is a client-side utility collection. It has no application server and does not intentionally transmit user-entered tool data.

## Reporting a vulnerability

Do not publish sensitive exploit details in a public issue. Contact the repository maintainer privately through the contact method listed on the GitHub profile. Include affected file(s), reproduction steps, impact, and a suggested fix if known.

## Security notes

- Password generation relies on the browser Web Crypto API.
- SHA-256 uses `crypto.subtle` and requires a secure context in supported browsers.
- Clipboard operations are subject to browser permissions.
- This project is provided as-is and has not undergone a formal security audit.
