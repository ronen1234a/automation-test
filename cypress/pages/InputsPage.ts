import { BasePage } from "./BasePage";

class InputsPage extends BasePage {
  protected readonly rootTestId = "section-inputs";

  textInput = () => this.el("text-input");
  textEcho = () => this.el("text-echo");
  passwordInput = () => this.el("password-input");
  togglePassword = () => this.el("toggle-password");
  numberInput = () => this.el("number-input");
  numberError = () => this.el("number-error");
  textarea = () => this.el("textarea");
  charCount = () => this.el("char-count");
  readonlyInput = () => this.el("readonly-input");
  disabledInput = () => this.el("disabled-input");
  clearAll = () => this.el("clear-inputs");
}

export const inputsPage = new InputsPage();
