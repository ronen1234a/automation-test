import type { Post } from "../../support/types";

/**
 * Pure API tests with cy.request (no browser UI): fast checks of the backend
 * contract the page depends on. If these fail, UI failures are expected too.
 */
describe("JSONPlaceholder API contract", () => {
  const api = () => Cypress.expose("apiBaseUrl") as string;

  it("GET /posts?_limit=10 returns 10 well-formed posts", () => {
    cy.request<Post[]>(`${api()}/posts?_limit=10`).then(({ status, body, headers }) => {
      expect(status).to.eq(200);
      expect(headers["content-type"]).to.include("application/json");
      expect(body).to.have.length(10);
      body.forEach((post) => {
        expect(post).to.have.all.keys("userId", "id", "title", "body");
        expect(post.title).to.be.a("string").and.not.be.empty;
      });
    });
  });

  it("GET /posts/:id returns the requested post", () => {
    cy.request<Post>(`${api()}/posts/1`).its("body").should("include", { id: 1, userId: 1 });
  });

  it("GET /posts/:id returns 404 for an unknown id", () => {
    // failOnStatusCode:false lets us assert on expected error codes.
    cy.request({ url: `${api()}/posts/99999`, failOnStatusCode: false }).its("status").should("eq", 404);
  });

  it("POST /posts echoes the payload with a new id", () => {
    const payload = { title: "Cypress", body: "contract test", userId: 1 };
    cy.request<Post>("POST", `${api()}/posts`, payload).then(({ status, body }) => {
      expect(status).to.eq(201);
      expect(body).to.include(payload);
      expect(body.id).to.be.a("number");
    });
  });
});
