describe("Registration", () => {
  beforeEach(() => {
    cy.fixture("testData").as("data");
  });

  it("registers a new user successfully with valid details", function () {
    cy.registerNewUser(this.data.newUser);
    cy.get(".navbar-nav").should("contain.text", this.data.newUser.name);
  });
});