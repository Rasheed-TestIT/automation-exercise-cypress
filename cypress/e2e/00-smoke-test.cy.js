describe("Smoke Test", () => {

  it("load the homepage successfully", () => {
    cy.visit("/");
    cy.contains("AutomationExercise").should("be.visible");
    
  })
})