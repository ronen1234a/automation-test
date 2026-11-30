import { alertsPage, modalPage } from "../../pages";
import { fmt, text } from "../../support/text";

describe("Native dialogs (alert / confirm / prompt)", () => {
  const page = alertsPage;
  beforeEach(() => page.open());

  it("shows an alert with the expected message", () => {
    // A stub both asserts the message and proves the alert actually fired.
    const onAlert = cy.stub().as("alert");
    cy.on("window:alert", onAlert);

    page.alertButton().click();
    cy.get("@alert").should("have.been.calledOnceWith", text.dialogs.alertText);
    page.result().should("have.text", text.dialogs.alertClosed);
  });

  it("accepts a confirm (Cypress default)", () => {
    cy.on("window:confirm", (msg) => {
      expect(msg).to.eq(text.dialogs.confirmText);
      return true;
    });
    page.confirmButton().click();
    page.result().should("have.text", text.dialogs.confirmAccepted);
  });

  it("dismisses a confirm", () => {
    cy.on("window:confirm", () => false);
    page.confirmButton().click();
    page.result().should("have.text", text.dialogs.confirmDismissed);
  });

  it("answers a prompt", () => {
    // Cypress has no prompt event, so stub window.prompt directly.
    cy.window().then((win) => {
      cy.stub(win, "prompt").as("prompt").returns("Cypress");
    });
    page.promptButton().click();
    cy.get("@prompt").should("have.been.calledOnce");
    page.result().should("have.text", fmt(text.dialogs.promptAnswered, { value: "Cypress" }));
  });

  it("cancels a prompt", () => {
    cy.window().then((win) => {
      cy.stub(win, "prompt").returns(null); // null = user pressed Cancel
    });
    page.promptButton().click();
    page.result().should("have.text", text.dialogs.promptCancelled);
  });
});

describe("Modal window", () => {
  const page = modalPage;
  beforeEach(() => page.open());

  it("opens hidden-by-default modal and focuses its input", () => {
    page.overlay().should("not.be.visible");
    page.openModal();
    page.noteInput().should("have.focus");
  });

  it("confirms without a note", () => {
    page.openModal().confirmButton().click();
    page.overlay().should("not.be.visible");
    page.result().should("have.text", text.dialogs.modalConfirmed);
  });

  it("confirms with a trimmed note", () => {
    page.openModal().noteInput().type("  ship it  ");
    page.confirmButton().click();
    page.result().should("have.text", fmt(text.dialogs.modalConfirmedWithNote, { note: "ship it" }));
  });

  it("clears the previous note when reopened", () => {
    page.openModal().noteInput().type("old note");
    page.cancelButton().click();
    page.openModal().noteInput().should("have.value", "");
  });

  // Every close path must lead to the same hidden state, with a distinct reason.
  const closePaths: Array<{ title: string; action: () => void; expected: string }> = [
    { title: "Cancel button", action: () => page.cancelButton().click(), expected: text.dialogs.modalCancelled },
    { title: "X button", action: () => page.closeButton().click(), expected: text.dialogs.modalClosedX },
    { title: "Escape key", action: () => cy.get("body").type("{esc}"), expected: text.dialogs.modalClosedEscape },
    {
      title: "click on the backdrop",
      action: () => page.overlay().click("topLeft"), // outside the dialog box
      expected: text.dialogs.modalClosedOutside,
    },
  ];

  closePaths.forEach(({ title, action, expected }) => {
    it(`closes via ${title}`, () => {
      page.openModal();
      action();
      page.overlay().should("not.be.visible");
      page.result().should("have.text", expected);
    });
  });

  it("ignores clicks inside the dialog box", () => {
    page.openModal().title().click();
    page.dialog().should("be.visible");
  });
});
