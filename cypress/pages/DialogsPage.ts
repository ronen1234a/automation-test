import { BasePage } from "./BasePage";

/** Native browser dialogs: alert / confirm / prompt (section 10). */
class AlertsPage extends BasePage {
  protected readonly rootTestId = "section-alerts";

  alertButton = () => this.el("alert-btn");
  confirmButton = () => this.el("confirm-btn");
  promptButton = () => this.el("prompt-btn");
  result = () => this.el("alert-result");
}

/** Custom in-page modal (section 13). The overlay lives outside the section, so it is looked up globally. */
class ModalPage extends BasePage {
  protected readonly rootTestId = "section-modal";

  openButton = () => this.el("open-modal");
  result = () => this.el("modal-result");
  overlay = () => cy.getByTestId("modal-overlay");
  dialog = () => cy.getByTestId("modal");
  title = () => cy.getByTestId("modal-title");
  noteInput = () => cy.getByTestId("modal-input");
  confirmButton = () => cy.getByTestId("modal-confirm");
  cancelButton = () => cy.getByTestId("modal-cancel");
  closeButton = () => cy.getByTestId("modal-close");

  openModal(): this {
    this.openButton().click();
    this.dialog().should("be.visible"); // sync point before interacting with the modal
    return this;
  }
}

export const alertsPage = new AlertsPage();
export const modalPage = new ModalPage();
