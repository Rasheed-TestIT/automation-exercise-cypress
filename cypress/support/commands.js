// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add("registerNewUser", (userData) => {
  const uniqueEmail = userData.email.replace(
    "{{timestamp}}",
    Date.now().toString()
  );

  cy.visit("/login");
  cy.get('[data-qa="signup-name"]').type(userData.name);
  cy.get('[data-qa="signup-email"]').type(uniqueEmail);
  cy.get('[data-qa="signup-button"]').click();

  cy.get(`#id_gender${userData.title === "Mr" ? "1" : "2"}`).click();
  cy.get('[data-qa="password"]').type(userData.password);
  cy.get('[data-qa="days"]').select(userData.day);
  cy.get('[data-qa="months"]').select(userData.month);
  cy.get('[data-qa="years"]').select(userData.year);

  cy.get('[data-qa="first_name"]').clear().type(userData.firstName);
  cy.get('[data-qa="last_name"]').clear().type(userData.lastName);
  cy.get('[data-qa="company"]').type(userData.company);
  cy.get('[data-qa="address"]').type(userData.address);
  cy.get('[data-qa="address2"]').type(userData.address2);
  cy.get('[data-qa="country"]').select(userData.country);
  cy.get('[data-qa="state"]').type(userData.state);
  cy.get('[data-qa="city"]').type(userData.city);
  cy.get('[data-qa="zipcode"]').type(userData.zipcode);
  cy.get('[data-qa="mobile_number"]').type(userData.mobileNumber);

  cy.get('[data-qa="create-account"]').click();
  cy.contains("Account Created!").should("be.visible");
  cy.get('[data-qa="continue-button"]').click();

  cy.wrap(uniqueEmail).as("registeredEmail");
});


Cypress.Commands.add("login", (email, password) => {
  cy.session(
    [email, password],
    () => {
      cy.visit("/login");
      cy.get('[data-qa="login-email"]').type(email);
      cy.get('[data-qa="login-password"]').type(password);
      cy.get('[data-qa="login-button"]').click();
      cy.location("pathname", { timeout: 8000 }).should("not.eq", "/login");
      cy.get(".navbar-nav").should("contain.text", "Logged in as");
    },
    {
      validate: () => {
        cy.visit("/");
        cy.get(".navbar-nav").should("contain.text", "Logged in as");
      },
    }
  );
  cy.visit("/");
});


Cypress.Commands.add("addProductToCartByIndex", (index = 0) => {
  cy.visit("/products");
  cy.get(".product-image-wrapper")
    .eq(index)
    .find(".productinfo")
    .find("a")
    .contains("Add to cart")
    .click({ force: true });
  cy.get(".modal-content").should("be.visible");
});