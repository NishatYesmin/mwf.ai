
describe('Create nurse Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create role', () => {

    cy.visit('https://stage.medworkforce.ai/nurses') 

    cy.contains('button', 'Create Nurse')
      .should('be.visible')
      .click()

  
  })
})