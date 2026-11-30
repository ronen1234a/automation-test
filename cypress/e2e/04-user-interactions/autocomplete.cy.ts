import { autocompletePage as page } from "../../pages";

describe("Autocomplete", () => {
  beforeEach(() => page.open());

  it("keeps the suggestion list hidden until the user types", () => {
    page.list().should("not.be.visible");
  });

  it("suggests only cities that contain the query", () => {
    page.input().type("תל");
    page.options()
      .should("have.length", 2)
      .each(($opt) => expect($opt.text()).to.contain("תל"));
  });

  it("selects a suggestion, fills the input and closes the list", () => {
    page.pick("חי", "חיפה");
    page.input().should("have.value", "חיפה");
    page.result().should("have.text", "חיפה");
    page.list().should("not.be.visible");
  });

  it("shows a 'no results' item for an unknown query", () => {
    page.input().type("zzz");
    page.noResults().should("be.visible");
    page.options().should("not.exist");
  });

  it("hides the list again when the input is cleared", () => {
    page.input().type("רמת").clear();
    page.list().should("not.be.visible");
  });
});
