describe("Checkout & Payment", () => {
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

    beforeEach(() => {
    cy.login(registeredEmail, password);
  });


  it("proceeds to checkout and displays address details", () => {
    cy.addProductToCartByIndex(0);
    cy.contains("View Cart").click();
    cy.get(".navbar-nav").should("contain.text", "Logged in as");
    cy.contains("Proceed To Checkout").click();
    cy.contains("Address Details").should("be.visible");
    cy.contains("Review Your Order").should("be.visible");
  });


    it("places an order successfully and shows confirmation", function () {
    cy.fixture("testData").then((data) => {
      cy.addProductToCartByIndex(0);
      cy.contains("View Cart").click();
      cy.contains("Proceed To Checkout").click();
      cy.contains("Place Order").click();

      cy.get('[data-qa="name-on-card"]').type("Alex Morgan");
      cy.get('[data-qa="card-number"]').type("4111111111111111");
      cy.get('[data-qa="cvc"]').type("123");
      cy.get('[data-qa="expiry-month"]').type("12");
      cy.get('[data-qa="expiry-year"]').type("2027");
      cy.get('[data-qa="pay-button"]').click();

      cy.contains("Congratulations! Your order has been confirmed!").should(
        "be.visible"
      );
    });
  });
});