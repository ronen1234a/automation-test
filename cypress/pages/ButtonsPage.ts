import { BasePage } from "./BasePage";

class ButtonsPage extends BasePage {
  protected readonly rootTestId = "section-buttons";

  clickButton = () => this.el("btn-click");
  doubleClickButton = () => this.el("btn-dblclick");
  rightClickButton = () => this.el("btn-rightclick");
  result = () => this.el("btn-result");

  counterValue = () => this.el("counter-value");
  plus = () => this.el("counter-plus");
  minus = () => this.el("counter-minus");
  reset = () => this.el("counter-reset");

  enableCheckbox = () => this.el("enable-checkbox");
  disabledButton = () => this.el("btn-disabled");
  disabledResult = () => this.el("disabled-result");

  /** Click "+" or "−" n times; negative n decrements. */
  changeCounterBy(n: number): this {
    const button = n >= 0 ? this.plus : this.minus;
    Cypress._.times(Math.abs(n), () => button().click());
    return this;
  }
}

export const buttonsPage = new ButtonsPage();
