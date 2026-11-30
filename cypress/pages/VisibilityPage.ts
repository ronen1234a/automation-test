import { BasePage } from "./BasePage";

class VisibilityPage extends BasePage {
  protected readonly rootTestId = "section-visibility";

  toggleButton = () => this.el("toggle-btn");
  toggleBox = () => this.el("toggle-box");
  removeButton = () => this.el("remove-btn");
  restoreButton = () => this.el("restore-btn");
  /** Global lookup on purpose: used to assert the element is gone from the DOM. */
  removableBox = () => cy.getByTestId("removable-box");
  displayNone = () => this.el("display-none");
  visibilityHidden = () => this.el("visibility-hidden");
  opacityZero = () => this.el("opacity-zero");
  visibleBox = () => this.el("visible-box");
}

export const visibilityPage = new VisibilityPage();
