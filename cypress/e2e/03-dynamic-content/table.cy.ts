import { tablePage as page } from "../../pages";

describe("Products table", () => {
  beforeEach(() => page.open());

  it("renders the seed data with correct totals", () => {
    page.rows().should("have.length", 8);
    page.rowCount().should("have.text", "8");
    page.stockTotal().should("have.text", "872");
  });

  it("shows 'out of stock' instead of zero", () => {
    page.row(8).findByTestId("cell-stock").should("have.text", "אזל");
  });

  context("search", () => {
    it("filters by category and recalculates totals", () => {
      page.filter("תאורה");
      page.rows().should("have.length", 2);
      page.columnValues("category").should("deep.equal", ["תאורה", "תאורה"]);
      page.stockTotal().should("have.text", "240");
    });

    it("filters by product name (partial match)", () => {
      page.filter("מנורת");
      page.columnValues("product").should("deep.equal", ["מנורת שולחן"]);
    });

    it("shows a 'no results' message for an unknown term", () => {
      page.filter("xyz-not-found");
      page.rows().should("not.exist");
      page.noResults().should("be.visible");
      page.rowCount().should("have.text", "0");
    });

    it("restores all rows when the search is cleared", () => {
      page.filter("ריהוט").filter("");
      page.rows().should("have.length", 8);
      page.noResults().should("not.be.visible");
    });
  });

  context("sorting", () => {
    it("sorts by id descending on the second header click", () => {
      page.sortBy("id", "desc");
      page.header("id").should("have.attr", "data-direction", "desc");
      page.columnValues("id").should("deep.equal", ["8", "7", "6", "5", "4", "3", "2", "1"]);
    });

    it("sorts numerically (not alphabetically) by stock", () => {
      page.sortBy("stock");
      // Sorting uses raw numbers, so the 0-stock row ("אזל") comes first.
      page.columnValues("stock").should("deep.equal", ["אזל", "5", "12", "35", "40", "80", "200", "500"]);
    });

    it("keeps the active filter while sorting", () => {
      page.filter("ציוד").sortBy("stock", "desc");
      page.columnValues("stock").should("deep.equal", ["500", "80", "35", "אזל"]);
    });
  });

  it("deletes a row and updates the totals", () => {
    page.deleteRow(7);
    page.row(7).should("not.exist");
    page.rows().should("have.length", 7);
    page.stockTotal().should("have.text", "372");
  });
});
