import { inputsPage as page } from "../../pages";
import { text } from "../../support/text";

describe("Text inputs", () => {
  beforeEach(() => page.open());

  it("echoes free text as the user types", () => {
    page.textInput().type("Hello Cypress");
    page.textEcho().should("have.text", "Hello Cypress");
  });

  it("toggles password visibility", () => {
    page.passwordInput().type("Secret!23", { log: false }).should("have.attr", "type", "password");

    page.togglePassword().should("have.text", text.inputs.showPassword).click();
    page.passwordInput().should("have.attr", "type", "text").and("have.value", "Secret!23");
    page.togglePassword().should("have.text", text.inputs.hidePassword);

    page.togglePassword().click();
    page.passwordInput().should("have.attr", "type", "password");
  });

  context("number field boundaries (1–100)", () => {
    // Boundary-value analysis: edges and one step outside each edge.
    const cases = [
      { value: "0", valid: false },
      { value: "1", valid: true },
      { value: "100", valid: true },
      { value: "101", valid: false },
      { value: "-7", valid: false },
    ];

    cases.forEach(({ value, valid }) => {
      it(`${valid ? "accepts" : "rejects"} ${value}`, () => {
        page.numberInput().type(value);
        page.numberError().should("have.text", valid ? "" : text.inputs.numberRangeError);
      });
    });

    it("clears the error once the value is fixed", () => {
      page.numberInput().type("150");
      page.numberError().should("not.be.empty");
      page.numberInput().clear().type("50");
      page.numberError().should("be.empty");
    });
  });

  context("textarea", () => {
    it("counts characters live", () => {
      page.textarea().type("abc");
      page.charCount().should("have.text", "3");
    });

    it("enforces maxlength of 100 characters", () => {
      // `delay: 0` keeps long typing fast; maxlength is enforced by the browser.
      page.textarea().type("x".repeat(120), { delay: 0 });
      page.textarea().invoke("val").should("have.length", 100);
      page.charCount().should("have.text", "100");
    });
  });

  it("locks the read-only and disabled fields", () => {
    // Gotcha: `type({ force: true })` skips Cypress' readonly check and WILL change the value,
    // so it can't prove a field is locked. Assert the locking properties instead.
    page.readonlyInput().should("have.prop", "readOnly", true).and("have.value", "ערך קבוע");
    page.disabledInput().should("be.disabled").and("have.value", "לא ניתן לערוך");
  });

  it("clears all editable fields with one click", () => {
    page.textInput().type("text");
    page.passwordInput().type("pass", { log: false });
    page.numberInput().type("500");
    page.textarea().type("long text");

    page.clearAll().click();

    [page.textInput, page.passwordInput, page.numberInput, page.textarea].forEach((field) =>
      field().should("have.value", ""),
    );
    page.textEcho().should("be.empty");
    page.charCount().should("have.text", "0");
    page.numberError().should("be.empty");
  });
});
