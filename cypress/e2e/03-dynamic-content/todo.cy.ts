import { todoPage as page } from "../../pages";
import { text } from "../../support/text";

describe("To-Do list", () => {
  const tasks = ["Write test plan", "Automate smoke suite", "Review flaky tests"];

  beforeEach(() => page.open());

  it("shows the empty state initially", () => {
    page.emptyState().should("be.visible");
    page.items().should("not.exist");
    page.total().should("have.text", "0");
  });

  it("adds tasks via button and Enter, then clears the input", () => {
    page.add(tasks[0], "button").add(tasks[1], "enter");

    page.items().should("have.length", 2);
    page.input().should("have.value", "");
    page.emptyState().should("not.be.visible");
    page.total().should("have.text", "2");
  });

  it("rejects empty and whitespace-only tasks", () => {
    page.addButton().click();
    page.error().should("have.text", text.todo.emptyError);

    page.add("   ");
    page.error().should("have.text", text.todo.emptyError);
    page.items().should("not.exist");
  });

  it("rejects duplicate tasks", () => {
    page.add(tasks[0]).add(tasks[0]);
    page.error().should("have.text", text.todo.duplicateError);
    page.items().should("have.length", 1);
  });

  it("marks a task done and undone, updating the counters", () => {
    page.addMany(tasks).toggle(tasks[1]);

    page.item(tasks[1]).should("have.class", "done");
    page.doneCount().should("have.text", "1");

    page.toggle(tasks[1]);
    page.item(tasks[1]).should("not.have.class", "done");
    page.doneCount().should("have.text", "0");
  });

  it("deletes a single task and keeps the others", () => {
    page.addMany(tasks).remove(tasks[0]);

    page.items().should("have.length", 2);
    page.item(tasks[0]).should("not.exist");
    page.total().should("have.text", "2");
  });

  it("'delete all' empties the list", () => {
    page.addMany(tasks).toggle(tasks[0]);
    page.clearAll().click();

    page.items().should("not.exist");
    page.total().should("have.text", "0");
    page.doneCount().should("have.text", "0");
    page.emptyState().should("be.visible");
  });
});
