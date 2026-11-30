import { specialInputsPage as page } from "../../pages";

describe("Special inputs: date, time, range, color, file", () => {
  beforeEach(() => page.open());

  it("combines date and time into one result", () => {
    // Native date/time inputs accept ISO values typed as text.
    page.date().type("2026-12-31");
    page.time().type("09:30");
    page.dateTimeResult().should("have.text", "2026-12-31 09:30");
  });

  it("updates the volume label when the slider moves", () => {
    page.rangeValue().should("have.text", "50");
    page.setNativeValue(page.range, "80");
    page.rangeValue().should("have.text", "80");
  });

  it("updates the color label and preview", () => {
    page.setNativeValue(page.color, "#16a34a");
    page.colorValue().should("have.text", "#16a34a");
    // Browsers normalise inline colors to rgb(), so compare against that form.
    page.colorPreview().should("have.css", "background-color", "rgb(22, 163, 74)");
  });

  context("file upload", () => {
    it("lists a single uploaded file with its size", () => {
      page.upload("uploads/notes.txt");
      page.fileItems().should("have.length", 1).first().should("contain.text", "notes.txt");
    });

    it("supports multiple files in one selection", () => {
      page.upload("uploads/notes.txt", "uploads/report.json");
      page.fileItems().should("have.length", 2);
      page.fileItems().eq(1).invoke("text").should("match", /^report\.json \(\d+ bytes\)$/);
    });

    it("accepts an in-memory file without touching disk", () => {
      // Generated content keeps the test independent of fixture files.
      page.fileInput().selectFile({
        contents: Cypress.Buffer.from("12345"),
        fileName: "generated.csv",
        mimeType: "text/csv",
      });
      page.fileItems().should("have.text", "generated.csv (5 bytes)");
    });
  });
});
