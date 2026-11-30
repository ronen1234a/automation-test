import { BasePage } from "./BasePage";

export type Fruit = "apple" | "banana" | "orange" | "grapes";
export type Size = "s" | "m" | "l" | "xl";

/** Checkboxes and radio buttons (section 5). */
class CheckboxesPage extends BasePage {
  protected readonly rootTestId = "section-checkboxes";

  selectAll = () => this.el("select-all");
  fruit = (name: Fruit) => this.el(`fruit-${name}`);
  allFruits = () => this.root().find("input.fruit");
  fruitsResult = () => this.el("fruits-result");
  size = (size: Size) => this.el(`size-${size}`);
  sizeResult = () => this.el("size-result");
}

/** Native <select> elements, including a dependent and a multi-select (section 6). */
class DropdownsPage extends BasePage {
  protected readonly rootTestId = "section-dropdowns";

  country = () => this.el("country-select");
  city = () => this.el("city-select");
  locationResult = () => this.el("location-result");
  languages = () => this.el("languages-select");
  languagesResult = () => this.el("languages-result");

  chooseLocation(countryCode: string, cityValue?: string): this {
    this.country().select(countryCode);
    if (cityValue) this.city().select(cityValue);
    return this;
  }
}

export const checkboxesPage = new CheckboxesPage();
export const dropdownsPage = new DropdownsPage();
