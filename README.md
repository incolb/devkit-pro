# DevKit — Developer Workspace

DevKit is a lightweight, privacy-first collection of everyday developer utilities. It is a static website built with HTML, CSS, and vanilla JavaScript. No framework, build step, account, backend, or third-party runtime dependency is required.

## Included tools

| Tool | What it does |
|---|---|
| JSON Formatter | Parses JSON, reports syntax errors, pretty-prints, and minifies |
| Base64 Converter | Encodes and decodes UTF-8 text |
| Password Generator | Generates configurable random passwords with Web Crypto |
| UUID Generator | Generates UUID v4 identifiers |
| Timestamp Converter | Converts Unix seconds to local and UTC date strings |
| Text Counter | Counts Unicode characters, words, lines, and estimated reading time |
| URL Encoder | Encodes and decodes URL components |
| SHA-256 Hash | Creates a SHA-256 digest with the Web Crypto API |
| Color Converter | Converts six-digit HEX colors to RGB and previews them |
| Search & filters | Searches tools and filters by category |

## Run locally

### Option A: open the file

Open `index.html` in a modern browser. Most tools work directly from the file.

### Option B: use a local server (recommended)

```bash
python -m http.server 8000
```

Open <http://localhost:8000>. A secure context (HTTPS or localhost) is required for some Web Crypto features such as SHA-256.

## Privacy and security

- Tool inputs are processed in the browser.
- The project does not include a backend, analytics, tracking pixels, or external JavaScript libraries.
- Clipboard access requires browser permission and may require HTTPS or localhost.
- Password generation uses the browser's cryptographically secure random number generator when available.
- Do not use this demo as a replacement for a dedicated password manager or security review.

## Project structure

```text
devkit/
├── index.html
├── styles.css
├── app.js
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
└── assets/
    └── favicon.svg
```

## Contributing

Bug reports, accessibility improvements, documentation fixes, and focused new utilities are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Roadmap

- Add automated browser tests.
- Improve keyboard navigation and screen-reader announcements.
- Add additional practical developer utilities based on community feedback.
- Add translations while keeping English as the default.

## License

Released under the MIT License. See [LICENSE](LICENSE).

\n## Additional tools in v2\n\n- JWT Decoder (decodes header/payload only; does not verify signatures)\n- Text Diff (line-oriented comparison)\n- Markdown Preview (safe subset; raw HTML escaped)\n- HTML Escape / Unescape\n- Regex Tester\n- Offline app-shell caching through a service worker (after first load on HTTPS/localhost)\n\nThe project now contains 15 utilities.\n