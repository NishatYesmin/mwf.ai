

describe('Intake Form - Full Flow (Fixed & Stable)', () => {
  
  //Need to create an appointmnet with new patient to run this 

  const url = 'https://stage-intake.medworkforce.ai/intake?token=87dc01b1b7473d2a700b4439b64c53f0e1d3a2fc9f2158f9f0e2843cfdd79276'

  const waitForPageReady = () => {
    cy.get('body', { timeout: 10000 })
      .should('not.have.attr', 'data-scroll-locked', '1')
  }

  const clickContinue = (nextSelector) => {

    waitForPageReady()

    cy.contains('button', 'Continue')
      .should('be.visible')
      .and('not.be.disabled')
      .click()

    waitForPageReady()

    if (nextSelector) {
      cy.get(nextSelector, { timeout: 10000 }).should('be.visible')
    }
  }

  it('should complete full intake form without skipping steps', () => {

    cy.visit(url)

    // -------- Step 1: Personal Info --------
    cy.xpath('/html/body/div[2]/div/main/div[2]/div/form/div/div[1]/div[1]/label').should('be.visible')
    cy.xpath('/html/body/div[2]/div/main/div[2]/div/form/div/div[1]/div[3]/label').should('be.visible')
    cy.xpath("(//div[@role='group'])[4]").should('be.visible') 
    cy.get('#dateOfBirth').click()
    cy.wait(2000)
    cy.get("select[aria-label='Choose the Month']").select('January')    
    cy.get("select[aria-label='Choose the Year']").select('1998')
    cy.wait(2000)
    cy.get("button[aria-label*='January 7th']").click() 
    cy.get('#gender').click()
    cy.xpath("//div[@id='radix-_r_1_']//div[2]").click()
    cy.get('[name="socialSecurityNumber"]').type('121212121')

    cy.get('#maritalStatus').click()
    cy.xpath("//div[@id='radix-_r_3_']//div[2]").click()
    cy.wait(300) 

    cy.get('#race').click({ force: true })
    cy.xpath("(//div[@role='option'])[3]").click()

    // cy.get('#ethnicity').click()
    // cy.contains('[role="option"]', 'Not Hispanic or Latino').click()
    // cy.wait(300) 
    
    cy.get('#ethnicity').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Not Hispanic or Latino', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping ethnicity — already has: "${current}"`)
  }
})
    
    cy.xpath('//*[@id="languagePreference"]').click()
    cy.wait(1500)
    cy.xpath("//div[@role='presentation']//div[2]").click()
    cy.get('[name="occupation"]').click().type('Engineer')

    clickContinue('[name="address.street"]')
    cy.wait(1500)


    // -------- Step 2: Address --------
    cy.get('[name="address.street"]').clear().type('21C Main Street')
    cy.get('[name="address.street2"]').type('Apt 49/c')
    cy.get('[name="address.city"]').type('Jamaica')

    cy.contains('State').click()
    cy.contains('[role="option"]', 'Alaska').click()

    cy.get('[name="address.zipCode"]').type('12432')
    cy.get('#consentToEmail').click()

    clickContinue('[name="emergencyContactName"]')


    // -------- Step 3: Emergency --------
    cy.get('[name="emergencyContactName"]').type('Jubair')
     
    cy.get('#emergencyContactRelationship').click()
    cy.get('[role="option"]', { timeout: 15000 }).contains('Spouse').click()

    cy.wait(500)
    cy.get('[name="emergencyContactPhone"]').type('+212-555-0150')
    cy.wait(500)
    cy.get('[name="emergencyContactEmail"]').type('jb@yopmail.com')
    clickContinue('[name="insurancePolicyNumber"]')


    // -------- Step 4: Insurance --------
    cy.contains('Insurance Provider').parent().find('select')
      .select('NYC PLC (+88901679014643)')

    cy.get('[name="insurancePolicyNumber"]').type('POL2631725')
    cy.get('[name="insuranceGroupNumber"]').type('GRP00123789')
    cy.get('[name="insuranceMemberId"]').type('MEM37239')

    cy.get('#insuranceEffectiveDate').click()
    cy.get("select[aria-label='Choose the Month']").select('January')
    cy.get("select[aria-label='Choose the Year']").select('2030')
    cy.get('.rdp-day_button').contains('10').click()

    cy.get('[name="insuranceSubscriberName"]').type('Jubair')

    clickContinue('[placeholder="Allergen (e.g., Penicillin)"]')


    // -------- Step 5: Medical History --------
     cy.xpath("(//div[contains(text(),'5')])[1]").click()
    cy.wait(2000)
    cy.get('[placeholder="Allergen (e.g., Penicillin)"]').type('Dust Allergy')
    cy.get('.grid > .data-\\[placeholder\\]\\:text-muted-foreground').click()
    cy.get('[role="listbox"]', { timeout: 10000 }).should('be.visible')
    cy.contains('[role="option"]', 'Moderate').click()
    cy.get("input[placeholder='Reaction']").type('Itching')
    cy.contains('button', 'Add Allergy').click()

    cy.get('[placeholder="Medication name"]').type('Fexo')
    cy.get('[placeholder="Dosage (e.g., 500mg)"]').type('120mg')
    cy.get('input[placeholder="Frequency (e.g., Twice daily)"]', { timeout: 10000 }).should('be.visible').click().clear().type('Twice daily')
    cy.contains('button', 'Add Medication').click()
    
    cy.get('#condition-Anxiety').click()
    cy.get(':nth-child(4) > .p-4 > .grid > .file\\:text-foreground').type('Appendix')
    cy.get('.grid > .inline-flex').click()
    cy.get("select[aria-label='Choose the Month']").select('February')    
    cy.get("select[aria-label='Choose the Year']").select('2025')
    cy.wait(2000)
    cy.contains('button.rdp-day_button', '12').click({ force: true })
    cy.contains('button', 'Add Surgery').click()

    cy.get('[name="medicalHistorySummary"]').type('Cold and Dust Allergy')
    cy.get('[name="preferredPharmacyName"]').type('NY Pharma')
    cy.get('[name="preferredPharmacyPhone"]').type('+16469805088')

    cy.get('[name="preferredPharmacyAddress.street"]').type('A-40, Main Street')
    cy.get('[name="preferredPharmacyAddress.street2"]').type(' 366.APT')
    cy.get('[name="preferredPharmacyAddress.city"]').type('New York').parent().click()
    cy.contains('State').parent().click()
    cy.get('div[role="option"]').should('be.visible').contains('Alaska').click()
    cy.get('[name="preferredPharmacyAddress.zipCode"]').type('12432')
    cy.get('.hidden > .bg-primary').click()
    cy.wait(1500)


    // -------- Step 6: Reason --------
    cy.get('[name="primaryReasonForVisit"]').type('Cold and Fever')
    cy.get('#issueDuration-few_days').click()
    cy.get('#previouslyTreated-true').click()

    clickContinue('#tobaccoUse-NO')
    cy.wait(1500)

    // -------- Step 7: Lifestyle --------
    cy.get('#tobaccoUse-NO').click()
    cy.get('#alcoholUse-NO').click()
    cy.get('#useRecreationalDrugs-false').click()
    cy.get('#hasHealthcareBarriers-false').click()
    clickContinue('#agreedToTerms')
    cy.wait(1500)

    // -------- Step 8: Review --------
    cy.get('#agreedToTerms').click()
    cy.get('#digital-signature').type('Jubair')
    cy.wait(1500)
    cy.contains('Submit Form').click({ force: true })
    cy.wait(1500)
    cy.get('.bg-card').should('be.visible')

  })
})