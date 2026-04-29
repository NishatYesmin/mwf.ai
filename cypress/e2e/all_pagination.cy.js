
describe('Create nurse Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create role', () => {


    cy.visit('https://stage.medworkforce.ai/appointments') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div/div[3]/div[2]/button[2]").click()
    
    cy.visit('https://stage.medworkforce.ai/patients') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div/div[4]/div[2]/button[2]").click()
    
    cy.visit('https://stage.medworkforce.ai/intake-forms') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div[4]/div/div[2]/button[2]").click()

    cy.visit('https://stage.medworkforce.ai/encounters') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div/div[2]/div[3]/div/div[2]/button[2]").click()
    
    cy.visit('https://stage.medworkforce.ai/doctors') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div/div[4]/div[2]/button[2]").click()

    cy.visit('https://stage.medworkforce.ai/intake-forms') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div[4]/div/div[2]/button[2]").click()

    cy.visit('https://stage.medworkforce.ai/users') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div/div[4]/div[2]/button[2]").click()

    cy.visit('https://stage.medworkforce.ai/intake-forms') 
    cy.xpath("/html/body/div[2]/div/div[2]/div/main/div/div[4]/div/div[2]/button[2]").click()

  
  })
})