import { iframePage as page } from "../../pages";

describe("iframe and links", () => {
  beforeEach(() => page.open());

  it("interacts with elements inside a same-origin iframe", () => {
    page.body().within(() => {
      cy.getByTestId("iframe-input").type("from Cypress");
      cy.getByTestId("iframe-btn").click();
      cy.getByTestId("iframe-result").should("have.text", "נשלח: from Cypress");
    });
  });

  it("opens the external link in a new tab, safely", () => {
    // Cypress controls one tab only: assert the contract (href + target), don't follow it.
    page.newTabLink()
      .should("have.attr", "target", "_blank")
      .and("have.attr", "href", "https://example.com");
  });

  it("jumps to the table via an in-page anchor", () => {
    page.anchorLink().click();
    cy.location("hash").should("eq", "#table");
    cy.getByTestId("section-table").should("be.visible");
  });
});
