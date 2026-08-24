// Known Defects Regression Suite
// Each test here asserts the CORRECT/expected behavior, not the current
// buggy behavior. A red X means the defect is still present — that's
// expected right now. A green check means it's been fixed. This file is
// meant to be run and read differently from the main suite: failures
// here are tracked defects, not broken tests.

describe("Defect Regression Suite", () => {
  it("DEF-006 (Critical) — cart should display a total/subtotal amount", () => {
    cy.addProductToCartByIndex(0);
    cy.contains("View Cart").click();
    cy.get("#cart_info").within(() => {
      cy.contains(/Total\s*:?\s*\$?\d+/i).should("exist");
    });
  });


  it("DEF-005 (High) — cart item quantity should be editable", () => {
    cy.addProductToCartByIndex(0);
    cy.contains("View Cart").click();
    cy.get(".cart_quantity button").should("not.have.class", "disabled");
  });
});