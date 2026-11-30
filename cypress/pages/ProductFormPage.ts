import type { Product, ProductField } from "../support/types";
import { BasePage } from "./BasePage";

class ProductFormPage extends BasePage {
  protected readonly rootTestId = "section-form";

  field = (name: ProductField) => this.el(`form-${name}`);
  category = () => this.el("form-category");
  condition = (value: Product["condition"]) => this.el(`form-condition-${value}`);
  confirm = () => this.el("form-confirm");
  featured = () => this.el("form-featured");
  submitButton = () => this.el("form-submit");
  resetButton = () => this.el("form-reset");

  error = (name: ProductField | "category" | "condition" | "confirm") => this.el(`error-${name}`);
  allErrors = () => this.root().find(".error");
  successBox = () => this.el("form-success");
  successText = () => this.el("form-success-text");
  summary = () => this.el("form-summary");

  /** Replace a text/number field value; empty string just clears it. */
  setField(name: ProductField, value: string): this {
    this.field(name).clear();
    if (value) this.field(name).type(value);
    return this;
  }

  fill(product: Product): this {
    this.setField("product-name", product.productName)
      .setField("sku", product.sku)
      .setField("price", product.price)
      .setField("sale-price", product.salePrice)
      .setField("quantity", product.quantity);
    this.category().select(product.category);
    this.condition(product.condition).check();
    this.confirm()[product.confirmed ? "check" : "uncheck"]();
    this.featured()[product.featured ? "check" : "uncheck"]();
    return this;
  }

  submit(): this {
    this.submitButton().click();
    return this;
  }
}

export const productFormPage = new ProductFormPage();
