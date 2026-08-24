describe("Login & Logout", () => {
  let registeredEmail;
  const password = "TestPass123!";

  before(function () {
    cy.fixture("testData").then((data) => {
      cy.registerNewUser(data.newUser);
      cy.get("@registeredEmail").then((email) => {
        registeredEmail = email;
      });
    });
  });

  it("logs in with valid registered credentials", () => {
    cy.login(registeredEmail, password);
    cy.get(".navbar-nav").should("contain.text", "Logged in as");
  });

  it("shows an error for incorrect login credentials", () => {
    cy.visit("/login");
    cy.get('[data-qa="login-email"]').type(registeredEmail);
    cy.get('[data-qa="login-password"]').type("WrongPassword123");
    cy.get('[data-qa="login-button"]').click();
    cy.contains("Your email or password is incorrect!").should("be.visible");
  });

    it("logs out successfully and blocks back-button access", () => {
    cy.login(registeredEmail, password);
    cy.get(".navbar-nav").should("contain.text", "Logged in as");
    cy.contains("Logout").click();
    cy.location("pathname").should("eq", "/login");

    // This checks for DEF-003 from the manual testing: after logout,
    // pressing the browser's back button should NOT silently show
    // logged-in content again from cache.
    cy.go("back");
    cy.get(".navbar-nav").should("not.contain.text", "Logged in as");
  });
});