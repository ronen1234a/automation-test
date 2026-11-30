import { loginPage as page } from "../../pages";
import { fmt, text } from "../../support/text";
import type { UsersFixture } from "../../support/types";

describe("Login", () => {
  beforeEach(function () {
    // Alias the fixture so every test reads it via `this.users` (requires `function`, not arrow).
    cy.fixture<UsersFixture>("users").as("users");
    page.open();
  });

  it("logs in with valid credentials and can log out", function () {
    const { admin } = this.users as UsersFixture;
    page.login(admin);

    page.message().should("have.text", text.login.welcome).and("have.class", "success-msg");
    page.form().should("not.be.visible");
    page.logout().should("be.visible").click();

    page.message().should("have.text", text.login.loggedOut);
    page.form().should("be.visible");
    page.username().should("have.value", "");
  });

  it("submits with the Enter key", function () {
    page.login((this.users as UsersFixture).admin, "enter");
    page.message().should("have.text", text.login.welcome);
  });

  it("trims spaces around the username", function () {
    const { admin } = this.users as UsersFixture;
    page.login({ ...admin, username: `  ${admin.username}  ` });
    page.message().should("have.text", text.login.welcome);
  });

  context("validation", () => {
    const blanks = [
      { title: "both fields empty", creds: { username: "", password: "" } },
      { title: "password empty", creds: { username: "admin", password: "" } },
      { title: "username empty", creds: { username: "", password: "1234" } },
    ];

    blanks.forEach(({ title, creds }) => {
      it(`requires all fields: ${title}`, () => {
        page.login(creds);
        page.message().should("have.text", text.login.missingFields).and("have.class", "error-msg");
      });
    });

    it("rejects a wrong password with attempt 1 of 3", function () {
      page.login((this.users as UsersFixture).wrongPassword);
      page.message().should("have.text", fmt(text.login.wrongCredentials, { n: 1 }));
    });
  });

  context("account lockout", () => {
    it("counts failed attempts and locks after the third", function () {
      const { unknownUser } = this.users as UsersFixture;

      [1, 2].forEach((attempt) => {
        page.login(unknownUser);
        page.message().should("have.text", fmt(text.login.wrongCredentials, { n: attempt }));
      });

      page.login(unknownUser);
      page.message().should("have.text", text.login.locked);
      page.submit().should("be.disabled");
    });

    it("rejects even valid credentials once locked", function () {
      const users = this.users as UsersFixture;
      Cypress._.times(3, () => page.login(users.wrongPassword));

      // Enter bypasses the disabled button, so this proves the lock is enforced in logic too.
      page.login(users.admin, "enter");
      page.message().should("have.text", text.login.locked);
    });

    it("resets the failure counter after a successful login", function () {
      const users = this.users as UsersFixture;
      Cypress._.times(2, () => page.login(users.wrongPassword));
      page.login(users.admin);
      page.logout().click();

      page.login(users.wrongPassword);
      page.message().should("have.text", fmt(text.login.wrongCredentials, { n: 1 }));
    });
  });
});
