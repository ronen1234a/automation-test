import { checkboxesPage, dropdownsPage } from "../../pages";
import { text } from "../../support/text";

describe("Checkboxes and radio buttons", () => {
  const page = checkboxesPage;
  beforeEach(() => page.open());

  it("lists selected fruits in the order they appear", () => {
    page.fruit("banana").check();
    page.fruit("apple").check();
    page.fruitsResult().should("have.text", "תפוח, בננה");
  });

  it("'select all' checks every fruit, and unchecking it clears them", () => {
    page.selectAll().check();
    page.allFruits().should("have.length", 4).and("be.checked");
    page.fruitsResult().should("have.text", text.selection.allFruits);

    page.selectAll().uncheck();
    page.allFruits().should("not.be.checked");
    page.fruitsResult().should("have.text", text.selection.noFruits);
  });

  it("puts 'select all' into the indeterminate state on partial selection", () => {
    page.fruit("orange").check();
    // `indeterminate` is a DOM property, not an attribute, so assert it with `have.prop`.
    page.selectAll().should("have.prop", "indeterminate", true).and("not.be.checked");
  });

  it("checks 'select all' automatically when every fruit is selected manually", () => {
    (["apple", "banana", "orange", "grapes"] as const).forEach((f) => page.fruit(f).check());
    page.selectAll().should("be.checked").and("have.prop", "indeterminate", false);
  });

  it("defaults to size M and allows only one size at a time", () => {
    page.size("m").should("be.checked");
    page.sizeResult().should("have.text", "M");

    page.size("l").check();
    page.size("l").should("be.checked");
    page.size("m").should("not.be.checked");
    page.sizeResult().should("have.text", "L");
  });

  it("keeps the sold-out size XL disabled", () => {
    page.size("xl").should("be.disabled");
  });
});

describe("Dropdowns", () => {
  const page = dropdownsPage;
  beforeEach(() => page.open());

  it("keeps the city list disabled until a country is chosen", () => {
    page.city().should("be.disabled");
    page.locationResult().should("have.text", "—");
  });

  it("loads cities that belong to the selected country", () => {
    page.country().select("FR");
    page.city()
      .should("be.enabled")
      .find("option:not([value=''])")
      .then(($opts) => Cypress._.map($opts, "value"))
      .should("deep.equal", ["paris", "lyon", "marseille"]);
  });

  it("shows the full 'country - city' selection", () => {
    page.chooseLocation("IL", "haifa");
    page.locationResult().should("have.text", "ישראל - חיפה");
  });

  it("resets the city when the country changes", () => {
    page.chooseLocation("US", "chicago");
    page.country().select("IL");
    page.city().should("have.value", "");
    page.locationResult().should("have.text", "ישראל");
  });

  it("supports multi-select", () => {
    page.languages().select(["he", "en", "ru"]);
    page.languages().invoke("val").should("deep.equal", ["he", "en", "ru"]);
    page.languagesResult().should("have.text", "עברית, אנגלית, רוסית");
  });
});
