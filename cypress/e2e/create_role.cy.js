
const getRandomRole = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    name: `Jr. Pharmacist ${random}`,
    description: `Role description ${random} - validates prescriptions`
  }
}


// ===== Test =====
describe('Create Role Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create role', () => {

    const role = getRandomRole()

    cy.visit('https://stage.medworkforce.ai/roles') 

    cy.contains('button', 'Create Role')
      .should('be.visible')
      .click()

    cy.get('input[name="name"]')
      .should('be.visible')
      .type(role.name)

    cy.get('textarea[name="description"]')
      .type(role.description)

    // submit
    cy.get('.flex-col-reverse > .bg-primary').click()

    cy.log(`Created Role: ${role.name}`)
  })
})