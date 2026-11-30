# Cypress + TypeScript: Automation Practice Suite

E2E suite for <https://qaautomationresume.com/automation-practice.html>.

## Run

```bash
npm test               # all specs, headless (Electron)
npm run cy:open        # interactive runner
npm run test:network   # API / intercept specs only
npm run typecheck      # TypeScript check, no run
```

## Structure

```
cypress/
  e2e/                       specs, one folder per topic
    00-smoke/                page loads, banner, nav anchors resolve
    01-ui-controls/          buttons, text inputs, checkboxes/dropdowns, date/range/color/file
    02-forms/                login (lockout), product form (data-driven validation)
    03-dynamic-content/      to-do, table (search/sort/delete), async waits, visibility
    04-user-interactions/    dialogs + modal, tabs/accordion, hover/drag/keyboard, autocomplete
    05-browser-features/     iframe + links, localStorage/cookies, shadow DOM/toast/scroll
    06-network/              UI with cy.intercept stubs + pure API contract tests (cy.request)
  pages/                     page objects, one per page section, exported from pages/index.ts
  fixtures/                  test data (users, products, posts), expected UI copy, upload files
  support/
    commands.ts              custom commands
    types.ts                 typed fixture contracts
    text.ts                  UI-copy accessor + fmt() template helper
```

## Custom commands

| Command | Purpose |
| --- | --- |
| `cy.getByTestId(id)` / `.findByTestId(id)` | Stable `data-testid` locators |
| `cy.visitPractice(onBeforeLoad?)` | Open the page, optionally seeding state first |
| `.dragTo(targetTestId)` | HTML5 drag & drop with a shared `DataTransfer` |
| `cy.iframeBody(id)` | Retry until a same-origin iframe is ready, then yield its body |
| `.shouldHaveTrimmedText(text)` | Retryable text assertion that ignores layout whitespace |

## Conventions

- Locate by `data-testid` only. Never use CSS classes or Hebrew text as locators.
- Page objects locate elements and perform actions. Assertions stay in specs.
- No `cy.wait(ms)`. Wait for state; use `cy.clock()`/`cy.tick()` for timers.
- Stub randomness and the network to keep tests deterministic. Keep one real end-to-end check per feature.
- Expected UI copy lives in `fixtures/ui-text.json`, not inline in specs.
- Cypress 16: public config is under `expose` (`Cypress.expose(key)`). Secrets go in `env` (`cy.env([...])`).
