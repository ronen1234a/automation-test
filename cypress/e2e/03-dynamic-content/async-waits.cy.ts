import { asyncPage as page } from "../../pages";
import { fmt, text } from "../../support/text";

/**
 * Two strategies for time-based UI:
 *  - Real time + explicit timeout: proves the app works end-to-end, but is slow.
 *  - cy.clock()/cy.tick(): fakes timers, so tests are fast and deterministic.
 * Never use a fixed cy.wait(ms) — wait for a state, not for a duration.
 */
describe("Async content and waits", () => {
  context("real timers", () => {
    beforeEach(() => page.open());

    it("shows a loader, then data (built-in retry, no hard wait)", () => {
      page.loadButton().click().should("be.disabled");
      page.loader().should("be.visible");

      page.loadedData().should("be.visible").and("contain.text", text.async.loaded);
      page.loader().should("not.be.visible");
      page.loadedItems().should("have.length", 3);
      page.loadButton().should("be.enabled");
    });

    it("waits for a slow element with an explicit per-command timeout", () => {
      page.delayedButton().click();
      page.delayedContainer().should("contain.text", text.async.waiting);
      // Raise the timeout only where it's needed instead of globally.
      page.delayedElement({ timeout: 7000 }).should("have.text", text.async.delayed);
    });
  });

  context("fake timers (cy.clock)", () => {
    beforeEach(() => {
      cy.clock();
      page.open();
    });

    it("renders the 5-second element instantly via tick", () => {
      page.delayedButton().click();
      page.delayedElement().should("not.exist");

      cy.tick(4999);
      page.delayedElement().should("not.exist"); // boundary: one ms early
      cy.tick(1);
      page.delayedElement().should("have.text", text.async.delayed);
    });

    it("tracks progress to 100% and shows completion", () => {
      page.progressButton().click();

      cy.tick(150 * 10); // 10 steps of 5%
      page.progressValue().should("have.text", "50");
      page.progressBar().should("have.attr", "style").and("contain", "width: 50%");
      page.progressDone().should("not.be.visible");

      cy.tick(150 * 10);
      page.progressValue().should("have.text", "100");
      page.progressDone().should("be.visible");
    });

    it("enables a button only after 3 seconds", () => {
      page.enableLaterTrigger().click();
      cy.tick(2900);
      page.enableLaterTarget().should("be.disabled");
      cy.tick(100);
      page.enableLaterTarget().should("be.enabled").click().should("have.text", text.async.clickedLater);
    });

    it("makes a random delay deterministic by stubbing Math.random", () => {
      // Random input = flaky test. Control it: random() = 0.5 → 1000 + 2500 = 3500 ms.
      cy.window().then((win) => {
        cy.stub(win.Math, "random").returns(0.5);
      });

      page.randomButton().click();
      page.randomResult().should("have.text", text.async.waiting);
      cy.tick(3500);
      page.randomResult().should("have.text", fmt(text.async.randomDone, { s: "3.5" }));
    });
  });
});
