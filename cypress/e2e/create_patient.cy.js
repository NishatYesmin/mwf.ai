
const getRandomUser = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    firstName: `Nishat${random}`,
    lastName: `Yesmin${random}`,
    email: `test${random}@email.com`,
    phone: `+1${Math.floor(1000000000 + Math.random() * 9000000000)}`
  }
}


// ===== Test =====
describe('Create Patient Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create patient', () => {

    const user = getRandomUser()

    cy.visit('https://stage.medworkforce.ai/patients')

    cy.contains('button', 'Create Patient')
      .should('be.visible')
      .click()

    cy.get('input[name="firstName"]')
      .should('be.visible')
      .type(user.firstName)

    cy.get('input[name="lastName"]')
      .type(user.lastName)

    cy.get('[name="preferredContactMethod"]')
      .select('Phone Call')

    cy.get('input[name="email"]')
      .type(user.email)

    cy.get('input[name="phone"]')
      .type(user.phone)

    cy.get('.flex-col-reverse > .bg-primary').click()
    cy.wait(1500)
    cy.log(`User Created: ${user.firstName} ${user.lastName}`)
  })
})