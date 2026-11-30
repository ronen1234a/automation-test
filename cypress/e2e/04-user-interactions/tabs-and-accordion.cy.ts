import { tabsPage as page } from "../../pages";

describe("Tabs and accordion", () => {
  beforeEach(() => page.open());

  context("tabs", () => {
    it("shows only the first tab's content by default", () => {
      page.tab(1).should("have.class", "active").and("have.attr", "aria-selected", "true");
      page.content(1).should("be.visible");
      page.content(2).should("not.be.visible");
      page.content(3).should("not.be.visible");
    });

    // Check every tab: exactly one active tab and one visible panel at any time.
    ([1, 2, 3] as const).forEach((n) => {
      it(`activates tab ${n} and its panel exclusively`, () => {
        page.tab(n).click();

        ([1, 2, 3] as const).forEach((other) => {
          const active = other === n;
          page.tab(other).should("have.attr", "aria-selected", String(active));
          page.content(other).should(active ? "be.visible" : "not.be.visible");
        });
      });
    });
  });

  context("accordion (native <details>)", () => {
    it("is collapsed by default", () => {
      page.accordion(1).should("not.have.attr", "open");
      page.accordionContent(1).should("not.be.visible");
    });

    it("expands and collapses on summary click", () => {
      page.accordionTitle(1).click();
      page.accordion(1).should("have.attr", "open");
      page.accordionContent(1).should("be.visible");

      page.accordionTitle(1).click();
      page.accordionContent(1).should("not.be.visible");
    });

    it("lets several sections be open at once", () => {
      page.accordionTitle(1).click();
      page.accordionTitle(2).click();
      page.accordionContent(1).should("be.visible");
      page.accordionContent(2).should("be.visible");
    });
  });
});
