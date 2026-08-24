describe("Shopping Cart", () => {
  it("adds a product to the cart from the products page", () => {
    cy.addProductToCartByIndex(0);
    cy.contains("View Cart").click();
    cy.get("#cart_info tbody tr").should("have.length.at.least", 1);
  });

    it("shows an empty-state message when the cart has no items", () => {
    cy.visit("/view_cart");
    cy.get("#empty_cart, .cart-empty").should("exist");
  });

   
});