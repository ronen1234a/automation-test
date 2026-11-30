import { BasePage } from "./BasePage";

/** Tabs + accordion (section 14). */
class TabsPage extends BasePage {
  protected readonly rootTestId = "section-tabs";

  tab = (n: 1 | 2 | 3) => this.el(`tab-${n}`);
  content = (n: 1 | 2 | 3) => this.el(`tab-content-${n}`);
  accordion = (n: 1 | 2) => this.el(`accordion-${n}`);
  accordionTitle = (n: 1 | 2) => this.el(`accordion-${n}-title`);
  accordionContent = (n: 1 | 2) => this.el(`accordion-${n}-content`);
}

/** Hover menu and native tooltip (section 15). */
class HoverPage extends BasePage {
  protected readonly rootTestId = "section-hover";

  box = () => this.el("hover-box");
  menu = () => this.el("hover-menu");
  link = (n: 1 | 2) => this.el(`hover-link-${n}`);
  tooltipTarget = () => this.el("tooltip-target");
  result = () => this.el("hover-result");
}

/** HTML5 drag and drop (section 16). */
class DragDropPage extends BasePage {
  protected readonly rootTestId = "section-dnd";

  item = (n: 1 | 2 | 3) => this.el(`drag-item-${n}`);
  sourceZone = () => this.el("zone-source");
  targetZone = () => this.el("zone-target");
  count = () => this.el("dnd-count");

  dragToTarget(n: 1 | 2 | 3): this {
    this.item(n).dragTo("zone-target");
    return this;
  }
}

/** Keyboard events (section 17). */
class KeyboardPage extends BasePage {
  protected readonly rootTestId = "section-keyboard";

  input = () => this.el("key-input");
  lastKey = () => this.el("last-key");
  combo = () => this.el("key-combo");
  enterResult = () => this.el("enter-result");
}

/** Autocomplete (section 18). */
class AutocompletePage extends BasePage {
  protected readonly rootTestId = "section-autocomplete";

  input = () => this.el("auto-input");
  list = () => this.el("auto-list");
  options = () => this.root().find('[data-testid="auto-option"]');
  noResults = () => this.root().find('[data-testid="auto-no-results"]');
  result = () => this.el("auto-result");

  pick(query: string, option: string): this {
    this.input().clear().type(query);
    this.options().contains(option).click();
    return this;
  }
}

export const tabsPage = new TabsPage();
export const hoverPage = new HoverPage();
export const dragDropPage = new DragDropPage();
export const keyboardPage = new KeyboardPage();
export const autocompletePage = new AutocompletePage();
