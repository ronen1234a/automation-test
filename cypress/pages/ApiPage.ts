import { BasePage } from "./BasePage";

class ApiPage extends BasePage {
  protected readonly rootTestId = "section-api";

  getAllButton = () => this.el("api-get");
  postIdInput = () => this.el("api-post-id");
  getOneButton = () => this.el("api-get-one");
  createButton = () => this.el("api-post");
  status = () => this.el("api-status");
  items = () => this.root().find('[data-testid="api-item"]');

  getPostById(id: number | string): this {
    this.postIdInput().clear();
    if (id !== "") this.postIdInput().type(String(id));
    this.getOneButton().click();
    return this;
  }
}

export const apiPage = new ApiPage();
