import { buttonsPage as page } from "../../pages";
import { text } from "../../support/text";

describe("Buttons", () => {
  beforeEach(() => page.open());

  context("mouse actions", () => {
    it("registers a regular click", () => {
      page.clickButton().click();
      page.result().should("have.text", text.buttons.click);
    });

    it("registers a double click", () => {
      page.doubleClickButton().dblclick();
      page.result().should("have.text", text.buttons.doubleClick);
    });

    it("registers a right click (context menu)", () => {
      page.rightClickButton().rightclick();
      page.result().should("have.text", text.buttons.rightClick);
    });

    it("ignores a single click on the double-click button", () => {
      // Negative check: the handler must not fire on the wrong event type.
      page.doubleClickButton().click();
      page.result().should("have.text", "—");
    });
  });

  context("counter", () => {
    it("starts at zero", () => {
      page.counterValue().should("have.text", "0");
    });

    it("increments, decrements below zero and resets", () => {
      page.changeCounterBy(3);
      page.counterValue().should("have.text", "3");

      page.changeCounterBy(-5);
      page.counterValue().should("have.text", "-2");

      page.reset().click();
      page.counterValue().should("have.text", "0");
    });
  });

  context("disabled button", () => {
    it("is disabled until the checkbox enables it", () => {
      page.disabledButton().should("be.disabled");

      page.enableCheckbox().check();
      page.disabledButton().should("be.enabled").click();
      page.disabledResult().should("have.text", text.buttons.disabledClicked);
    });

    it("is disabled again when the checkbox is cleared", () => {
      page.enableCheckbox().check().uncheck();
      page.disabledButton().should("be.disabled");
      page.disabledResult().should("be.empty");
    });
  });
});
