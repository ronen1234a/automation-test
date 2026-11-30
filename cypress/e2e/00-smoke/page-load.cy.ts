/**
 * Smoke: fast, broad checks that the page is up and structurally sound.
 * Run first; if these fail, deeper specs will fail for the same reason.
 */
describe("Smoke: practice page", () => {
  beforeEach(() => cy.visitPractice());

  it("loads with the expected title, language and direction", () => {
    cy.title().should("include", "דף תרגול אוטומציה");
    cy.get("html").should("have.attr", "lang", "he").and("have.attr", "dir", "rtl");
  });

  it("shows the demo disclaimer banner", () => {
    // The banner text is wrapped in markup whitespace, so compare it trimmed.
    cy.getByTestId("demo-banner").should("be.visible").shouldHaveTrimmedText("⚠️ דף דמו לתרגול בדיקות אוטומציה — לא מערכת אמיתית.");
  });

  it("every navigation link targets an existing section", () => {
    cy.getByTestId("nav")
      .find("a")
      .should("have.length", 22)
      .each(($a) => {
        const hash = $a.attr("href")!;
        cy.get(hash).should("exist"); // a broken anchor is a silent UX bug
      });
  });
});
