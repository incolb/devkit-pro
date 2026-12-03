# Contributing to DevKit

Thanks for considering a contribution. The goal is to keep DevKit useful, fast, understandable, and privacy-first.

## Before you start

1. Search existing issues to avoid duplicate work.
2. For a new feature, open an issue describing the user problem and proposed behavior.
3. Keep pull requests focused. One feature or fix per pull request is easier to review.

## Local development

DevKit is a static site. No install step is required.

```bash
python -m http.server 8000
```

Visit `http://localhost:8000` in a modern browser.

## Contribution guidelines

- Use plain HTML, CSS, and JavaScript unless a change has a clear reason to add a dependency.
- Do not add analytics, trackers, remote fonts, or external runtime scripts.
- Keep user-provided content in the browser. Do not transmit tool input to a server.
- Use semantic HTML and visible focus styles.
- Make controls keyboard accessible and provide status messages for actions.
- Handle invalid input explicitly. Never silently report success for failed operations.
- Avoid unnecessary permissions and persistent storage.
- Update the README when behavior or project structure changes.

## Pull request checklist

- [ ] The change solves a clearly described problem.
- [ ] Existing tools still work.
- [ ] Invalid input is handled.
- [ ] Keyboard focus is visible and controls have labels.
- [ ] No user input is sent to an external service.
- [ ] Documentation is updated where needed.
- [ ] The pull request explains how the change was tested.

## Reporting bugs

Include the browser and operating system, steps to reproduce, expected behavior, and actual behavior. Remove private or sensitive data from screenshots and examples.
