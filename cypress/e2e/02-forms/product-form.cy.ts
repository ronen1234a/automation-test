import products from "../../fixtures/products.json";
import { productFormPage as page } from "../../pages";
import { fmt, text } from "../../support/text";
import type { InvalidProductCase, Product } from "../../support/types";

// JSON is imported (not cy.fixture) because data-driven `it` blocks are generated
// synchronously, before any Cypress command runs.
const validProduct = products.valid as Product;
const invalidCases = products.invalidCases as InvalidProductCase[];

describe("Product form", () => {
  beforeEach(() => page.open());

  it("creates a product and echoes the submitted data", () => {
    page.fill(validProduct).submit();

    page.successBox().should("be.visible");
    page.successText().should("have.text", fmt(text.productForm.success, { name: validProduct.productName }));
    page.allErrors().each(($e) => expect($e.text()).to.be.empty);

    // Contract check: the summary is JSON, so compare objects instead of fragile text.
    page.summary().invoke("text").then(JSON.parse).should("deep.equal", validProduct);
  });

  it("accepts a product without the optional sale price and 'featured' flag", () => {
    page.fill({ ...validProduct, salePrice: "", featured: false }).submit();
    page.successBox().should("be.visible");
  });

  it("shows every required-field error on an empty submit", () => {
    page.submit();

    Cypress._.forEach(text.productForm.required, (message, field) => {
      page.error(field as keyof typeof text.productForm.required).should("have.text", message);
    });
    page.error("sale-price").should("be.empty"); // optional field
    page.successBox().should("not.be.visible");
  });

  context("field validation (data-driven from fixture)", () => {
    invalidCases.forEach(({ title, field, value, error }) => {
      it(`rejects ${title}`, () => {
        page.fill(validProduct).setField(field, value).submit();

        page.error(field).should("have.text", error);
        page.successBox().should("not.be.visible");
      });
    });
  });

  it("clears a field's error as soon as the user edits it", () => {
    page.submit();
    page.error("sku").should("not.be.empty");

    page.field("sku").type("A");
    page.error("sku").should("be.empty");
  });

  it("reset clears values, errors and the success message", () => {
    page.fill(validProduct).submit();
    page.successBox().should("be.visible");

    page.resetButton().click();

    page.successBox().should("not.be.visible");
    page.field("product-name").should("have.value", "");
    page.category().should("have.value", "");
    page.confirm().should("not.be.checked");
  });
});
