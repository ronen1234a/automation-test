import { BasePage } from "./BasePage";

export type SortColumn = "id" | "product" | "category" | "stock";

class TablePage extends BasePage {
  protected readonly rootTestId = "section-table";

  search = () => this.el("table-search");
  header = (column: SortColumn) => this.el(`th-${column}`);
  rows = () => this.root().find('[data-testid="table-row"]');
  row = (id: number) => this.root().find(`[data-testid="table-row"][data-id="${id}"]`);
  rowCount = () => this.el("table-count");
  stockTotal = () => this.el("table-stock-total");
  noResults = () => this.el("table-no-results");

  filter(query: string): this {
    this.search().clear();
    if (query) this.search().type(query);
    return this;
  }

  sortBy(column: SortColumn, direction: "asc" | "desc" = "asc"): this {
    this.header(column).click();
    if (direction === "desc") this.header(column).click();
    return this;
  }

  deleteRow(id: number): this {
    this.row(id).findByTestId("row-delete").click();
    return this;
  }

  /** Yield the visible text of one column, top to bottom. */
  columnValues(column: SortColumn): Cypress.Chainable<string[]> {
    return this.rows()
      .find(`[data-testid="cell-${column}"]`)
      .then(($cells) => Cypress._.map($cells, (c) => c.innerText.trim()));
  }
}

export const tablePage = new TablePage();
