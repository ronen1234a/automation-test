import { BasePage } from "./BasePage";

/** iframe + links (section 19). */
class IframePage extends BasePage {
  protected readonly rootTestId = "section-iframe";

  readonly iframeTestId = "test-iframe";
  iframe = () => this.el(this.iframeTestId);
  body = () => cy.iframeBody(this.iframeTestId);
  newTabLink = () => this.el("new-tab-link");
  anchorLink = () => this.el("anchor-link");
}

/** localStorage + cookies (section 20). */
class StoragePage extends BasePage {
  protected readonly rootTestId = "section-storage";

  readonly storageKey = "practiceValue";
  readonly cookieName = "practiceCookie";

  input = () => this.el("storage-input");
  save = () => this.el("ls-save");
  load = () => this.el("ls-load");
  clear = () => this.el("ls-clear");
  result = () => this.el("ls-result");
  setCookie = () => this.el("cookie-set");
  readCookies = () => this.el("cookie-read");
  cookieResult = () => this.el("cookie-result");

  saveValue(value: string): this {
    this.input().clear().type(value);
    this.save().click();
    return this;
  }
}

/** Toast, Shadow DOM and scrollable container (section 22). */
class MiscPage extends BasePage {
  protected readonly rootTestId = "section-misc";

  toastButton = () => this.el("toast-btn");
  toast = () => cy.getByTestId("toast");
  shadowHost = () => this.el("shadow-host");
  shadowButton = () => this.shadowHost().shadow().find('[data-testid="shadow-btn"]');
  shadowResult = () => this.shadowHost().shadow().find('[data-testid="shadow-result"]');
  scrollBox = () => this.el("scroll-box");
  scrollBottomButton = () => this.el("scroll-bottom-btn");
  result = () => this.el("misc-result");
}

export const iframePage = new IframePage();
export const storagePage = new StoragePage();
export const miscPage = new MiscPage();
