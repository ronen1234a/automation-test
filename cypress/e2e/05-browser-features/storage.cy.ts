import { storagePage as page } from "../../pages";
import { fmt, text } from "../../support/text";

// Cypress clears storage and cookies between tests (testIsolation), so every test starts clean.
describe("localStorage and cookies", () => {
  const value = "qa-automation";

  context("localStorage", () => {
    beforeEach(() => page.open());

    it("saves the value to localStorage (verified at the storage layer)", () => {
      page.saveValue(value);
      page.result().should("have.text", fmt(text.storage.saved, { value }));

      // Verify the real side effect, not only the UI message.
      cy.window().its("localStorage").invoke("getItem", page.storageKey).should("eq", value);
    });

    it("reports when nothing is stored", () => {
      page.load().click();
      page.result().should("have.text", text.storage.empty);
    });

    it("clears the stored value", () => {
      page.saveValue(value);
      page.clear().click();
      page.result().should("have.text", text.storage.cleared);
      cy.window().its("localStorage").invoke("getItem", page.storageKey).should("be.null");
    });

    it("survives a page reload", () => {
      page.saveValue(value);
      cy.reload();
      page.load().click();
      page.result().should("have.text", fmt(text.storage.loaded, { value }));
    });
  });

  it("loads a value seeded before the app starts", () => {
    // Seeding state directly is faster than driving the UI to create it.
    page.open((win) => win.localStorage.setItem(page.storageKey, "seeded"));
    page.load().click();
    page.result().should("have.text", fmt(text.storage.loaded, { value: "seeded" }));
  });

  context("cookies", () => {
    beforeEach(() => page.open());

    it("creates the practice cookie", () => {
      page.setCookie().click();
      page.cookieResult().should("have.text", text.storage.cookieCreated);
      cy.getCookie(page.cookieName).should("include", { value: "hello123", path: "/" });
    });

    it("reads cookies set by the test", () => {
      cy.setCookie("qaSession", "abc");
      page.readCookies().click();
      page.cookieResult().should("contain.text", "qaSession=abc");
    });
  });
});
