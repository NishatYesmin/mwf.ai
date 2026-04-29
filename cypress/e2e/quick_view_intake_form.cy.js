describe('View Intake Forms Test', () => {

  beforeEach(() => {
  cy.login()
})

  it('should view intake forms from Appointmemts', () => {

    cy.visit('https://stage.medworkforce.ai/appointments') 
    cy.xpath('//*[@id="radix-_r_28_"]').click()
    cy.wait(2000)
    cy.xpath('//*[@id="radix-_r_29_"]/div[4]').click()
    cy.xpath('//*[@id="radix-_r_3o_"]').click()
    cy.wait(2000)
    cy.xpath('//*[@id="radix-_r_3p_"]/div[1]').click()
    cy.wait(2000)
   
    

  })
})