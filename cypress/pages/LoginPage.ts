import type { Credentials } from "../support/types";
import { BasePage } from "./BasePage";

class LoginPage extends BasePage {
  protected readonly rootTestId = "section-login";

  form = () => this.el("login-form");
  username = () => this.el("login-username");
  password = () => this.el("login-password");
  submit = () => this.el("login-btn");
  message = () => this.el("login-message");
  logout = () => this.el("logout-btn");

  /** Fill only non-empty values so blank-field scenarios reuse the same action. */
  login({ username, password }: Credentials, submitWith: "click" | "enter" = "click"): this {
    if (username) this.username().clear().type(username);
    if (password) this.password().clear().type(password, { log: false }); // keep secrets out of logs
    if (submitWith === "enter") this.password().type("{enter}");
    else this.submit().click();
    return this;
  }
}

export const loginPage = new LoginPage();
