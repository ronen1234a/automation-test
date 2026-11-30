import { BasePage } from "./BasePage";

class AsyncPage extends BasePage {
  protected readonly rootTestId = "section-async";

  loadButton = () => this.el("load-btn");
  loader = () => this.el("loader");
  loadedData = () => this.el("loaded-data");
  loadedItems = () => this.root().find('[data-testid="loaded-item"]');

  delayedButton = () => this.el("delayed-btn");
  delayedContainer = () => this.el("delayed-container");
  delayedElement = (options?: Partial<Cypress.Timeoutable>) =>
    this.root().find('[data-testid="delayed-element"]', options);

  randomButton = () => this.el("random-btn");
  randomResult = () => this.el("random-result");

  progressButton = () => this.el("progress-btn");
  progressBar = () => this.el("progress-bar");
  progressValue = () => this.el("progress-value");
  progressDone = () => this.el("progress-done");

  enableLaterTrigger = () => this.el("enable-later-trigger");
  enableLaterTarget = () => this.el("enable-later-target");
}

export const asyncPage = new AsyncPage();
