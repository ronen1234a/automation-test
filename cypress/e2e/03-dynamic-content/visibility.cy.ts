import { visibilityPage as page } from "../../pages";

describe("Element visibility", () => {
  beforeEach(() => page.open());

  it("hides and shows an element that stays in the DOM", () => {
    page.toggleBox().should("be.visible");
    page.toggleButton().click();
    page.toggleBox().should("exist").and("not.be.visible");
    page.toggleButton().click();
    page.toggleBox().should("be.visible");
  });

  it("removes an element from the DOM and restores it", () => {
    page.removeButton().click();
    // `not.exist` (DOM) is a different claim than `not.be.visible` (CSS).
    page.removableBox().should("not.exist");

    page.restoreButton().click();
    page.removableBox().should("be.visible");
  });

  it("restore is idempotent — it never duplicates the element", () => {
    page.restoreButton().click().click();
    page.removableBox().should("have.length", 1);
  });

  it("knows how Cypress treats each CSS hiding technique", () => {
    page.displayNone().should("not.be.visible");
    page.visibilityHidden().should("not.be.visible");
    // Gotcha: opacity:0 counts as hidden for visibility checks but is still clickable.
    page.opacityZero().should("not.be.visible").and("have.css", "opacity", "0");
    page.visibleBox().should("be.visible");
  });
});
