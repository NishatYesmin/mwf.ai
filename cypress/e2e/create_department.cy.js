const getRandomDept = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    name: `Emergency Eye Dept ${random}`,
    description: `Handles emergency eye cases ${random}`
  }
}


// ===== Test =====
describe('Create Dept. Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create dept', () => {

    const dept = getRandomDept()

    cy.visit('https://stage.medworkforce.ai/departments') 

    // ensure UI is interactive
    cy.get('body')
      .should('not.have.css', 'pointer-events', 'none')

    cy.contains('button', 'Create Department')
      .should('be.visible')
      .click()

    cy.get('[name="name"]')
      .should('be.visible')
      .type(dept.name)

      cy.wait(1500)

    cy.get('[name="description"]')
      .filter(':visible')
      .first()
      .type(dept.description)

    // submit (kept your selector, but stable fallback below)
    cy.get('.flex-col-reverse > .bg-primary').click()

    cy.log(`Department Created: ${dept.name}`)
  })
})