import { BasePage } from "./BasePage";

class TodoPage extends BasePage {
  protected readonly rootTestId = "section-todo";

  input = () => this.el("todo-input");
  addButton = () => this.el("todo-add");
  error = () => this.el("todo-error");
  items = () => this.root().find('[data-testid="todo-item"]');
  emptyState = () => this.el("todo-empty");
  total = () => this.el("todo-count");
  doneCount = () => this.el("todo-done-count");
  clearAll = () => this.el("todo-clear");

  /** Locate a row by its visible text — resilient to re-render and reordering. */
  item = (text: string) => this.items().filter(`:has([data-testid="todo-text"]:contains("${text}"))`);

  add(text: string, via: "button" | "enter" = "button"): this {
    if (via === "enter") this.input().type(`${text}{enter}`);
    else {
      this.input().type(text);
      this.addButton().click();
    }
    return this;
  }

  addMany(texts: string[]): this {
    texts.forEach((t) => this.add(t, "enter"));
    return this;
  }

  toggle(text: string): this {
    this.item(text).findByTestId("todo-check").click();
    return this;
  }

  remove(text: string): this {
    this.item(text).findByTestId("todo-delete").click();
    return this;
  }
}

export const todoPage = new TodoPage();
