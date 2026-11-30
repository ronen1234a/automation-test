import { apiPage as page } from "../../pages";
import { fmt, text } from "../../support/text";
import type { Post } from "../../support/types";

/**
 * UI ↔ network tests. Stubbing (cy.intercept with a response) isolates the UI
 * from the backend, so we can test edge cases like 404/500 on demand.
 */
describe("API section — UI with network control", () => {
  const api = () => Cypress.expose("apiBaseUrl") as string;
  const postsRoute = { method: "GET", url: `${api()}/posts?_limit=10` };

  beforeEach(() => page.open());

  it("renders posts from a stubbed response", () => {
    cy.intercept(postsRoute, { fixture: "posts.json" }).as("getPosts");
    page.getAllButton().click();

    cy.wait("@getPosts");
    cy.fixture<Post[]>("posts.json").then((posts) => {
      page.status().should("have.text", fmt(text.api.loadedMany, { n: posts.length }));
      page.items().should("have.length", posts.length);
      page.items().first().should("have.text", `${posts[0].id}. ${posts[0].title}`);
    });
  });

  it("shows a loading state while the request is in flight", () => {
    // A delayed stub makes the transient "loading" state observable.
    cy.intercept(postsRoute, { fixture: "posts.json", delay: 800 }).as("getPosts");
    page.getAllButton().click();
    page.status().should("have.text", "טוען...");
    cy.wait("@getPosts");
    page.status().should("have.class", "success-msg");
  });

  it("handles a server error gracefully", () => {
    cy.intercept(postsRoute, { statusCode: 500, body: {} }).as("getPosts");
    page.getAllButton().click();
    cy.wait("@getPosts");
    page.status().should("have.text", fmt(text.api.httpError, { status: 500 })).and("have.class", "error-msg");
    page.items().should("not.exist");
  });

  it("handles a network failure", () => {
    cy.intercept(postsRoute, { forceNetworkError: true }).as("getPosts");
    page.getAllButton().click();
    page.status().should("have.class", "error-msg").and("contain.text", "שגיאה");
  });

  it("requests a single post by id", () => {
    cy.intercept("GET", `${api()}/posts/42`, {
      body: { userId: 1, id: 42, title: "The answer", body: "stub" } satisfies Post,
    }).as("getOne");

    page.getPostById(42);
    cy.wait("@getOne");
    page.status().should("have.text", text.api.loadedOne);
    page.items().should("have.text", "42. The answer");
  });

  it("maps a 404 to a friendly message", () => {
    cy.intercept("GET", `${api()}/posts/999`, { statusCode: 404, body: {} }).as("getOne");
    page.getPostById(999);
    cy.wait("@getOne");
    page.status().should("have.text", text.api.notFound);
  });

  it("validates the id on the client without calling the API", () => {
    cy.intercept("GET", `${api()}/posts/*`, cy.spy().as("anyPostCall"));
    page.getPostById("");
    page.status().should("have.text", text.api.missingId);
    cy.get("@anyPostCall").should("not.have.been.called");
  });

  it("sends the expected POST payload", () => {
    cy.intercept("POST", `${api()}/posts`, { statusCode: 201, body: { id: 101 } }).as("createPost");
    page.createButton().click();

    // Assert the request contract, not only the UI result.
    cy.wait("@createPost").then(({ request }) => {
      expect(request.headers["content-type"]).to.include("application/json");
      expect(request.body).to.deep.equal({ title: "פוסט בדיקה", body: "נוצר מדף התרגול", userId: 1 });
    });
    page.status().should("have.text", fmt(text.api.created, { id: 101 }));
  });

  it("works end-to-end against the real API (spy only, no stub)", () => {
    cy.intercept(postsRoute).as("getPosts");
    page.getAllButton().click();
    cy.wait("@getPosts").its("response.statusCode").should("eq", 200);
    page.items().should("have.length", 10);
  });
});
