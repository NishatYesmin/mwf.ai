//Randomly failed when system can not find slot in the doctor calender
const getRandomPatient = () => {
  const random = Math.floor(Math.random() * 100000)
  const randomPhone = '+88017' + Math.floor(10000000 + Math.random() * 90000000)

  return {
    email: `patient${random}@yopmail.com`,
    phone: randomPhone,
    firstName: `Faiza${random}`,
    lastName: `Ahmed${random}`,
    email: `patient${random}@yopmail.com`,
    
  }
}

describe('Create Appointments Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create appointments', () => {

    const patient = getRandomPatient()

    cy.visit('https://stage.medworkforce.ai/appointments') 

    cy.contains('button', 'New Appointment').click()
    cy.wait(3000)
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div/div[3]/div[1]/div[2]/div[1]/button').should('be.visible').click()
    cy.wait(1000)

    cy.get('input[placeholder*="Search by name"]').last().type('Dr. Firoz', { force: true })
    cy.contains('DR. Firoz').should('be.visible').click()
    cy.get(':nth-child(1) > [data-day="2026-05-01"] > .cursor-pointer').click()

    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div/div[3]/div[1]/div[2]/div[2]//table/tbody/tr/td/button[not(@disabled)]').then(($dates) => {

    const randomIndex = Math.floor(Math.random() * $dates.length)
    cy.wrap($dates[randomIndex]).click()
  })
    cy.get('.space-y-4 > .bg-primary').click()
    cy.wait(3000)

    cy.xpath('.//*[@id="radix-_r_74_"]/span').click()

    
    cy.wait(2000)
    cy.get('[role="gridcell"] button').not('[disabled]').then($days => {
    const randomDay = Math.floor(Math.random() * $days.length)
    cy.wrap($days.eq(randomDay)).click()
  })
     cy.get('button.group.relative.flex.flex-col', { timeout: 15000 }).should('be.visible').should('have.length.greaterThan', 0)


    cy.get('button.group.relative.flex.flex-col').not('[disabled]').filter(':visible').then($slots => {
    const randomIndex = Math.floor(Math.random() * $slots.length)
    cy.log('Available slots: ' + $slots.length)
    cy.log('Selected slot index: ' + randomIndex)

    cy.wrap($slots.eq(randomIndex)).click()
  })

    cy.get('#patient-email').type(patient.email)
    cy.xpath('//*[@id="patient-phone"]').type(patient.phone)
    cy.get('#patient-first').type(patient.firstName)
    cy.get('#patient-last').type(patient.lastName)

    cy.get('.flex.gap-3 > .bg-primary').click()
    cy.wait(3000)
    cy.xpath("//button[normalize-space()='Done']").click()
    cy.wait(2000)

  })
})

