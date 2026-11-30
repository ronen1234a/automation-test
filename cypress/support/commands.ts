/// <reference types="cypress" />

/**
 * Custom commands.
 * Rule of thumb: a command is for a *generic* capability reused across many specs
 * (selectors, drag & drop, iframes). Page-specific flows belong in page objects.
 */

declare global {
  namespace Cypress {
    interface Chainable<Subject = any> {
      /** Select element(s) by `data-testid` — the most stable locator strategy. */
      getByTestId(testId: string, options?: Partial<Loggable & Timeoutable & Withinable & Shadow>): Chainable<JQuery<HTMLElement>>;

      /** Child command: find a `data-testid` inside the current subject. */
      findByTestId(testId: string, options?: Partial<Loggable & Timeoutable & Shadow>): Chainable<JQuery<HTMLElement>>;

      /** Open the practice page; optional hook to seed storage/stubs before app scripts run. */
      visitPractice(onBeforeLoad?: (win: Cypress.AUTWindow) => void): Chainable<Cypress.AUTWindow>;

      /** Child command: native HTML5 drag & drop of the subject onto the target. */
      dragTo(targetTestId: string): Chainable<JQuery<HTMLElement>>;

      /** Yield the <body> of a same-origin iframe, wrapped for chaining. */
      iframeBody(testId: string): Chainable<JQuery<HTMLElement>>;

      /** Assert an element's trimmed text equals the expected value (ignores layout whitespace). */
      shouldHaveTrimmedText(expected: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

Cypress.Commands.add("getByTestId", (testId, options = {}) => {
  return cy.get(`[data-testid="${testId}"]`, options);
});

Cypress.Commands.add("findByTestId", { prevSubject: "element" }, (subject, testId, options = {}) => {
  return cy.wrap(subject, { log: false }).find(`[data-testid="${testId}"]`, options);
});

Cypress.Commands.add("visitPractice", (onBeforeLoad) => {
  return cy.visit(Cypress.expose("practicePath") as string, { onBeforeLoad });
});

Cypress.Commands.add("dragTo", { prevSubject: "element" }, (subject, targetTestId) => {
  // One shared DataTransfer object carries the payload between dragstart and drop,
  // exactly like a real browser drag session.
  const dataTransfer = new DataTransfer();
  cy.wrap(subject).trigger("dragstart", { dataTransfer });
  cy.getByTestId(targetTestId)
    .trigger("dragenter", { dataTransfer })
    .trigger("dragover", { dataTransfer })
    .trigger("drop", { dataTransfer });
  cy.wrap(subject).trigger("dragend", { dataTransfer });
  return cy.wrap(subject, { log: false });
});

Cypress.Commands.add("iframeBody", (testId) => {
  // `its` retries until the iframe document is loaded and its body has content.
  return cy
    .getByTestId(testId)
    .its("0.contentDocument.body")
    .should("not.be.empty")
    .then((body) => cy.wrap(body as HTMLElement));
});

Cypress.Commands.add("shouldHaveTrimmedText", { prevSubject: "element" }, (subject, expected) => {
  // `should(callback)` keeps the assertion retryable, unlike a plain `.then`.
  return cy.wrap(subject, { log: false }).should(($el) => {
    expect($el.text().trim()).to.eq(expected);
  });
});

export {};
