
//
describe('Create Encounter Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create encounters', () => {

    cy.visit('https://stage.medworkforce.ai/appointments') 

    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div/div[2]/div/table/tbody/tr[3]/td[10]/div/button').click()

    // cy.get('#radix-_r_2b_').click()
    cy.get('.text-green-600').click()

    cy.get('#radix-_r_2b_').click()
    cy.xpath("//div[normalize-space()='Prescription']").click()
    cy.wait(1500)
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[1]/div[3]/div/div[2]/section/div[3]/div[1]/div[2]/div/div[1]/h3/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[1]/div[3]/div/div[2]/section/div[3]/div[1]/div[2]/div/div[1]/div/div/ul/li[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[1]/div[3]/div/div[2]/section/div[3]/div[2]/ul/li').should('be.visible')
    cy.xpath("//button[normalize-space()='Save']").click()
    cy.wait(1500)

//     ///Vitals

    cy.xpath("(//button[normalize-space()='Vitals'])[1]").click()
    cy.xpath("//input[@placeholder='120']").type('110')
    cy.xpath("(//input[@placeholder='80'])[1]").type('70')
    cy.xpath("(//input[@placeholder='70'])[1]").type('59')
    cy.xpath("(//input[@placeholder='175'])[1]").type('170')
    cy.xpath("(//input[@placeholder='72'])[1]").type('70')
    cy.xpath("(//input[@placeholder='98.6'])[1]").type('98')
    cy.xpath("(//input[@placeholder='16'])[1]").type('15')
    cy.xpath("(//input[@placeholder='98'])[1]").type('97')
    cy.xpath("(//button[normalize-space()='Save'])[1]").click()
    cy.wait(1500)

//    //Family history

    cy.xpath("(//button[normalize-space()='Family history'])[1]").click()
    cy.xpath("(//button[normalize-space()='Add person'])[1]").click()
    cy.xpath("(//textarea[@id='issues-0'])[1]").type('Hiper Tension')
    cy.xpath("(//button[normalize-space()='Save'])[1]").click()
    cy.wait(1500)

    // MedicalHistory

    cy.xpath("(//button[normalize-space()='Medical history'])[1]").click()
    cy.xpath("(//p[@class='leading-relaxed text-muted-foreground whitespace-pre-wrap'])[1]").should('be.visible')
    cy.xpath("(//li[normalize-space()='Anxiety'])[1]").should('be.visible')
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[1]/div[3]/div/div[5]/section/div[3]/div[1]/button').click()
    cy.xpath("(//div[@role='option'])[2]").click()
    cy.wait(1500)
    cy.xpath("//button[normalize-space()='Add condition']").click()
    cy.xpath("(//input[@placeholder='e.g. Hypertension, Type 2 diabetes'])[1]").type('Cold and Fever')
    cy.xpath("//button[normalize-space()='Save']").click()
    cy.wait(1500)
    cy.reload()

    //Drug History

    cy.xpath("(//button[normalize-space()='Drug history'])[1]").click()
    cy.xpath("(//div[@class='rounded-lg border border-border/80 bg-muted/20 p-4'])[1]").should('be.visible')
    cy.xpath("(//textarea[@placeholder='Drug history notes for this visit…'])[1]").type('For cold allergy')
    cy.xpath("//button[normalize-space()='Save']").click()
    cy.wait(1500)

    //Diagnosis

    cy.xpath("(//button[normalize-space()='Diagnosis'])[1]").click()
    cy.xpath("(//input[@placeholder='e.g. hypertension, E11, chest pain...'])[1]").type('cold')
    cy.xpath("(//button[normalize-space()='Search'])[1]").click()
    cy.xpath("(//button[@type='button'][normalize-space()='Add'])[1]").click()
    cy.xpath("//button[normalize-space()='Save']").click()
    cy.wait(1500)

    //Medicine

    cy.xpath("(//button[normalize-space()='Medicine'])[1]").click()
    cy.xpath("(//input[@placeholder='e.g. acetaminophen, ibuprofen'])[1]").type('Ibuprofen')
    cy.xpath("//button[normalize-space()='Search']").click()
    cy.wait(1500)
    cy.xpath("(//button[normalize-space()='Select'])[1]").click()
    cy.wait(1500)
    cy.xpath('/html/body/div[4]/div[2]/div[2]/div[1]/button').click()
    cy.wait(1500)
    cy.get('[role="option"]').eq(1).click()   
    cy.xpath("//input[@placeholder='e.g. 7']").type('7')
    cy.wait(1500)
    cy.xpath("//button[normalize-space()='Add to prescription']").click()

   // Lab Test
    cy.xpath("(//button[normalize-space()='Lab Tests'])[1]").click()
    cy.xpath("(//input[@placeholder='Search by test name or code...'])[1]").type('CBC')   
    cy.xpath("(//button[normalize-space()='Search'])[1]").click()
    cy.wait(1500)
    cy.xpath("(//button)[15]").click()
    cy.xpath("(//button[normalize-space()='Add Test'])[1]").click()
    cy.xpath("(//section[@class='space-y-4'])[2]").should('be.visible')

    //Follow-up
    cy.xpath("(//button[normalize-space()='Follow Up'])[1]").click()
    cy.xpath("(//button[@aria-label='Go to the Next Month'])[1]").click()
    cy.xpath("//button[normalize-space()='14']").click()
    cy.xpath("(//textarea[@placeholder='Enter any specific instructions for the follow-up visit...'])[1]").type('Bring all reports')
    cy.xpath("//button[normalize-space()='Save']").click()
    cy.wait(1500)


    cy.xpath("//button[normalize-space()='Complete & Send Email']").click()
    cy.wait(2000)








    // cy.xpath("//button[normalize-space()='Save']").click()
    // cy.wait(1500)



})
})