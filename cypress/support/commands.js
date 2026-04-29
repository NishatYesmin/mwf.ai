// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('login', () => {

  cy.visit('https://stage.medworkforce.ai/login')

  cy.get('input[name="email"]').type('user11@yopmail.com')
  cy.get('input[name="password"]').type('123456789')
  cy.get('.cursor-pointer').click()
  cy.wait(2000)
  // wait until login finishes (important)
  cy.url().should('not.include', '/login')
})

// Cypress.Commands.add('uploadProfilePhoto', (imagePath) => {
//   cy.contains('Profile Photo')
//     .parent()
//     .find('input[type="file"]')
//     .should('exist')
//     .selectFile(imagePath, { force: true })
// })