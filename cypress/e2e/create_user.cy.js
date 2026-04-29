
const getRandomUser = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    email: `testuser${random}@yopmail.com`,
    password: 'Password123!',
    firstName: `Delruba${random}`,
    lastName: `Yesmin${random}`,
    phone: `+1${Math.floor(1000000000 + Math.random() * 9000000000)}`
  }
}


// ===== Test =====
describe('Create User Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create user', () => {

    const user = getRandomUser()

    cy.visit('https://stage.medworkforce.ai/users') 

    cy.contains('button', 'Create User')
      .should('be.visible')
      .click()

    cy.get('input[name="email"]').type(user.email)
    cy.get('input[name="password"]').type(user.password)
    cy.get('input[name="firstName"]').type(user.firstName)
    cy.get('input[name="lastName"]').type(user.lastName)
    cy.get('input[name="phone"]').type(user.phone)

    cy.get('.flex-col-reverse > .bg-primary').click()

    cy.log(`Created User: ${user.email}`)
  })
})