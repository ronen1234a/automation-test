import { BasePage } from "./BasePage";

class SpecialInputsPage extends BasePage {
  protected readonly rootTestId = "section-special";

  date = () => this.el("date-input");
  time = () => this.el("time-input");
  dateTimeResult = () => this.el("datetime-result");
  range = () => this.el("range-input");
  rangeValue = () => this.el("range-value");
  color = () => this.el("color-input");
  colorValue = () => this.el("color-value");
  colorPreview = () => this.el("color-preview");
  fileInput = () => this.el("file-input");
  fileItems = () => this.root().find('[data-testid="file-item"]');

  /**
   * Range, color, date and time inputs can't be typed into reliably.
   * Set the value via the native setter and dispatch the events the app listens to.
   */
  setNativeValue(input: () => Cypress.Chainable<JQuery<HTMLElement>>, value: string): this {
    input()
      .invoke("val", value)
      .trigger("input")
      .trigger("change");
    return this;
  }

  upload(...fixturePaths: string[]): this {
    this.fileInput().selectFile(fixturePaths.map((p) => `cypress/fixtures/${p}`));
    return this;
  }
}

export const specialInputsPage = new SpecialInputsPage();
