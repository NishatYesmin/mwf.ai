
const getRandomSpeciality = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    name: `Eye Cornia Speciality ${random}`,
    description: `Eye-Cornia ${random}`
  }
}

describe('Create Specialities Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create Specialities', () => {

    const speciality = getRandomSpeciality()

    cy.visit('https://stage.medworkforce.ai/specialities') 
    cy.contains('button', 'Create Speciality').click()

    cy.get('[name="name"]').type(speciality.name)

    cy.contains('label', 'Yes').click()

    cy.get('.space-y-3 > :nth-child(3) > .h-8')
      .click()
      .type(speciality.description)

    cy.get('.flex-col-reverse > .bg-primary').click()
  })

})