describe('Login Test', () => {
  it('should login successfully', () => {
    cy.visit('https://stage.medworkforce.ai/login')

    cy.get('input[name="email"]').type('user11@yopmail.com')
    cy.get('input[name="password"]').type('123456789')
    cy.get('.cursor-pointer').click()
   
  })
})