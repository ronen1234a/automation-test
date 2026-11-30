import { dragDropPage, hoverPage, keyboardPage } from "../../pages";

describe("Hover", () => {
  const page = hoverPage;
  beforeEach(() => page.open());

  it("reveals the menu on mouseover and hides it on mouseleave", () => {
    // Cypress can't move a real cursor; trigger the exact events the app listens to.
    page.menu().should("not.be.visible");
    page.box().trigger("mouseover");
    page.menu().should("be.visible");
    page.box().trigger("mouseleave");
    page.menu().should("not.be.visible");
  });

  it("selects an item from the hover menu", () => {
    page.box().trigger("mouseover");
    page.link(2).click();
    page.result().should("have.text", "נבחר: הגדרות");
  });

  it("exposes the tooltip text through the title attribute", () => {
    page.tooltipTarget().should("have.attr", "title", "אני tooltip!");
  });
});

describe("Drag and drop", () => {
  const page = dragDropPage;
  beforeEach(() => page.open());

  it("moves one item into the target zone", () => {
    page.dragToTarget(2);
    page.targetZone().find('[data-testid="drag-item-2"]').should("exist");
    page.sourceZone().find('[data-testid="drag-item-2"]').should("not.exist");
    page.count().should("have.text", "1");
  });

  it("moves all items and counts them", () => {
    page.dragToTarget(1).dragToTarget(2).dragToTarget(3);
    page.targetZone().children().should("have.length", 3);
    page.sourceZone().children().should("have.length", 0);
    page.count().should("have.text", "3");
  });

  it("can move an item back to the source zone", () => {
    page.dragToTarget(1);
    page.item(1).dragTo("zone-source");
    page.count().should("have.text", "0");
  });
});

describe("Keyboard", () => {
  const page = keyboardPage;
  beforeEach(() => page.open());

  it("reports Enter together with the typed text", () => {
    page.input().type("hello{enter}");
    page.lastKey().should("have.text", "Enter");
    page.enterResult().should("have.text", "נלחץ Enter עם הטקסט: hello");
  });

  it("names the Space key explicitly", () => {
    page.input().type(" ");
    page.lastKey().should("have.text", "Space");
  });

  const combos = [
    { keys: "{ctrl+a}", expected: "Ctrl+A" },
    { keys: "{alt+x}", expected: "Alt+X" },
    { keys: "{esc}", expected: "Escape" },
    { keys: "{downArrow}", expected: "ArrowDown" },
  ];

  combos.forEach(({ keys, expected }) => {
    it(`detects ${expected}`, () => {
      page.input().type(keys);
      page.combo().should("have.text", expected);
    });
  });
});
