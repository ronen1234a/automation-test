import { miscPage as page } from "../../pages";
import { text } from "../../support/text";

describe("Shadow DOM, toast and scrolling", () => {
  it("clicks a button inside an open shadow root", () => {
    page.open();
    // Regular `find` stops at the shadow boundary; `.shadow()` crosses it.
    page.shadowButton().click();
    page.shadowResult().should("have.text", text.misc.shadowClicked);
  });

  it("shows a toast that disappears after 3 seconds", () => {
    cy.clock();
    page.open();

    page.toastButton().click();
    page.toast().should("be.visible").and("have.text", text.misc.toast);

    cy.tick(3000);
    page.toast().should("not.be.visible");
  });

  it("restarts the toast timer on a second click", () => {
    cy.clock();
    page.open();

    page.toastButton().click();
    cy.tick(2000);
    page.toastButton().click();
    cy.tick(2000); // 4s after the first click, only 2s after the second
    page.toast().should("be.visible");
    cy.tick(1000);
    page.toast().should("not.be.visible");
  });

  it("scrolls inside a container to reach a hidden button", () => {
    page.open();
    page.scrollBottomButton().scrollIntoView().should("be.visible").click();
    page.result().should("have.text", text.misc.scrollClicked);
    page.scrollBox().invoke("scrollTop").should("be.greaterThan", 0);
  });
});
