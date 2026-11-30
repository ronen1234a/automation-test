/**
 * Base for all section page objects.
 * The practice site is a single page split into sections, so each page object
 * models one section (its root test id) and exposes elements + user-level actions.
 * Assertions stay in specs; page objects only locate and act.
 */
export abstract class BasePage {
  protected abstract readonly rootTestId: string;

  /**
   * Returns void on purpose: `beforeEach(() => page.open())` must not hand Mocha
   * a non-chainable value after queuing cy commands (Cypress rejects that).
   */
  open(onBeforeLoad?: (win: Cypress.AUTWindow) => void): void {
    cy.visitPractice(onBeforeLoad);
  }

  root(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.getByTestId(this.rootTestId);
  }

  /** Scoped lookup: protects against duplicate test ids elsewhere on the page. */
  protected el(testId: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.root().findByTestId(testId);
  }
}
