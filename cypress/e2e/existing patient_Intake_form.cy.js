
describe('Intake Form - Existing Patient', () => {

  // Existing Patient - jahir , need to create a form befor running
  const url = 'https://stage-intake.medworkforce.ai/intake?token=98a4a45cb4587630f1c7e34444ab0ed02fc45f413b849653ae8030719230cd61'

  const waitForPageReady = () => {
    cy.get('body', { timeout: 10000 })
      .should('not.have.attr', 'data-scroll-locked', '1')
  }

  // KEY FIX: force: true because Continue button is inside overflow:hidden parent
  const clickContinue = (nextSelector) => {
    waitForPageReady()
    cy.contains('button', 'Continue')
      .click({ force: true })
    waitForPageReady()
    if (nextSelector) {
      cy.get(nextSelector, { timeout: 10000 }).should('be.visible')
    }
  }

  it('should complete intake form, filling only empty fields', () => {

    cy.visit(url)
    waitForPageReady()

    // -------- Step 1: Personal Info --------

    // First Name
    cy.get('[name="firstName"]').then($el => {
      if (!$el.val() || $el.val().trim() === '') {
        cy.wrap($el).type('Jahir')
      } else {
        cy.log(`⏭ Skipping firstName — already has: "${$el.val()}"`)
      }
    })

    // Last Name
    cy.get('[name="lastName"]').then($el => {
      if (!$el.val() || $el.val().trim() === '') {
        cy.wrap($el).type('Islam')
      } else {
        cy.log(`⏭ Skipping lastName — already has: "${$el.val()}"`)
      }
    })

    // Email
    cy.get('[name="email"]').then($el => {
      if (!$el.val() || $el.val().trim() === '') {
        cy.wrap($el).type('jahir.i345@yopmail.com')
      } else {
        cy.log(`⏭ Skipping email — already has: "${$el.val()}"`)
      }
    })

    // Date of Birth
    cy.get('#dateOfBirth').then($el => {
      const btnText = $el.text().trim()
      const isEmpty = btnText === '' || btnText.toLowerCase().includes('pick') || btnText.toLowerCase().includes('date')
      if (isEmpty) {
        cy.wrap($el).click({ force: true })
        cy.wait(2000)
        cy.get("select[aria-label='Choose the Month']").select('January')
        cy.get("select[aria-label='Choose the Year']").select('1998')
        cy.wait(2000)
        cy.get("button[aria-label*='January 7th']").click()
        cy.get('body').should('not.have.attr', 'data-scroll-locked')
      } else {
        cy.log(`⏭ Skipping DOB — already set: "${btnText}"`)
      }
    })

    cy.wait(300)

    // // Gender

cy.get('#gender').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Female', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping gender — already has: "${current}"`)
  }
})

// Marital Status
cy.get('#maritalStatus').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Married', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping maritalStatus — already has: "${current}"`)
  }
})

// Race
cy.get('#race').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Asian', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping race — already has: "${current}"`)
  }
})

// Ethnicity
cy.get('#ethnicity').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Not Hispanic or Latino', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping ethnicity — already has: "${current}"`)
  }
})

// Language
cy.get('#languagePreference').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'English', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping languagePreference — already has: "${current}"`)
  }
})

//Occopation
cy.get('#occupation').then($field => {

  const current = $field.val()?.toString().trim()

  if (!current || current === '') {

    cy.get('#occupation')
      .click({ force: true })
      .clear()
      .type('Engineer')

  } else {

    cy.log(`⏭ Skipping occupation — already has: "${current}"`)

  }

})
   cy.xpath('/html/body/div[2]/div/main/div[3]/button[2]').click()

// -------- Step 2: Address --------
// 

cy.get('[name="address.street"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('21C Main Street')
  } else {
    cy.log(`⏭ Skipping address.street — already has: "${$el.val()}"`)
  }
})

cy.get('[name="address.street2"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Apt 49/c')
  } else {
    cy.log(`⏭ Skipping address.street2 — already has: "${$el.val()}"`)
  }
})

cy.get('[name="address.city"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Jamaica')
  } else {
    cy.log(`⏭ Skipping address.city — already has: "${$el.val()}"`)
  }
})

cy.contains('State').parent().find('button').then($trigger => {

  const fullText = $trigger.text().trim()

  if (fullText === '' || fullText.toLowerCase().startsWith('select')) {

    cy.wrap($trigger).click({ force: true })

    cy.contains('[role="option"]', 'Alaska', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true })

  } else {

    cy.log(`⏭ Skipping State — already has: "${fullText}"`)

  }

})

cy.get('[name="address.zipCode"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('12432')
  } else {
    cy.log(`⏭ Skipping zipCode — already has: "${$el.val()}"`)
  }
})

cy.get('#consentToEmail').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click({ force: true })
  } else {
    cy.log('⏭ Skipping consentToEmail — already checked')
  }
})

cy.wait(1000)

cy.xpath('/html/body/div[2]/div/main/div[3]/button[2]').click()


// -------- Step 3: Emergency Contact --------
cy.get('[name="emergencyContactName"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Jubair')
  } else {
    cy.log(`⏭ Skipping emergencyContactName — already has: "${$el.val()}"`)
  }
})

cy.get('#emergencyContactRelationship').then($trigger => {
  const fullText = $trigger.text().trim()
  if (fullText === '' || fullText.toLowerCase().startsWith('select')) {
    cy.get('body').should('not.have.attr', 'data-scroll-locked')
    cy.wrap($trigger).click({ force: true })
    cy.get('body').should('not.have.attr', 'data-scroll-locked')
    cy.get('[role="option"]', { timeout: 15000 }).contains('Spouse').click()
    cy.get('body').should('not.have.attr', 'data-scroll-locked')
  } else {
    cy.log(`⏭ Skipping emergencyContactRelationship — already has: "${fullText}"`)
  }
})

cy.wait(500)

cy.get('[name="emergencyContactPhone"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('+212-555-0150')
  } else {
    cy.log(`⏭ Skipping emergencyContactPhone — already has: "${$el.val()}"`)
  }
})

cy.get('[name="emergencyContactEmail"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('jb@yopmail.com')
  } else {
    cy.log(`⏭ Skipping emergencyContactEmail — already has: "${$el.val()}"`)
  }
})

 cy.xpath('/html/body/div[2]/div/main/div[3]/button[2]').click()


// -------- Step 4: Insurance --------
cy.contains('Insurance Provider').parent().find('select').then($sel => {
  if (!$sel.val() || $sel.val() === '') {
    cy.wrap($sel).select('NYC PLC (+88901679014643)')
  } else {
    cy.log(`⏭ Skipping Insurance Provider — already: "${$sel.val()}"`)
  }
})

cy.get('[name="insurancePolicyNumber"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('POL2631725')
  } else {
    cy.log(`⏭ Skipping insurancePolicyNumber — already has: "${$el.val()}"`)
  }
})

cy.get('[name="insuranceGroupNumber"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('GRP00123789')
  } else {
    cy.log(`⏭ Skipping insuranceGroupNumber — already has: "${$el.val()}"`)
  }
})

cy.get('[name="insuranceMemberId"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('MEM37239')
  } else {
    cy.log(`⏭ Skipping insuranceMemberId — already has: "${$el.val()}"`)
  }
})

cy.get('#insuranceEffectiveDate').then($el => {
  const btnText = $el.text().trim()
  const isEmpty = btnText === '' || btnText.toLowerCase().includes('pick') || btnText.toLowerCase().includes('date')
  if (isEmpty) {
    cy.wrap($el).click({ force: true })
    cy.get('body').should('not.have.attr', 'data-scroll-locked')
    cy.get("select[aria-label='Choose the Month']").select('January')
    cy.get("select[aria-label='Choose the Year']").select('2030')
    cy.get('.rdp-day_button').contains('10').click()
    cy.get('body').should('not.have.attr', 'data-scroll-locked')
  } else {
    cy.log(`⏭ Skipping insuranceEffectiveDate — already: "${btnText}"`)
  }
})

cy.get('[name="insuranceSubscriberName"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Jubair')
  } else {
    cy.log(`⏭ Skipping insuranceSubscriberName — already has: "${$el.val()}"`)
  }
})

clickContinue('[placeholder="Allergen (e.g., Penicillin)"]')
cy.wait(1500)


// -------- Step 5: Medical History --------
cy.xpath("(//div[contains(text(),'5')])[1]").click()
cy.wait(2000)

cy.get('[placeholder="Allergen (e.g., Penicillin)"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Dust Allergy')
    cy.get('.grid > .data-\\[placeholder\\]\\:text-muted-foreground').click()
    cy.get('[role="listbox"]', { timeout: 10000 }).should('be.visible')
    cy.contains('[role="option"]', 'Moderate').click()
    cy.get("input[placeholder='Reaction']").type('Itching')
    cy.contains('button', 'Add Allergy').click()
  } else {
    cy.log('⏭ Skipping allergy — already entered')
  }
})

cy.get('[placeholder="Medication name"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Fexo')
    cy.get('[placeholder="Dosage (e.g., 500mg)"]').type('120mg')
    cy.get('input[placeholder="Frequency (e.g., Twice daily)"]', { timeout: 10000 })
      .should('be.visible').click().clear().type('Twice daily')
    cy.contains('button', 'Add Medication').click()
  } else {
    cy.log('⏭ Skipping medication — already entered')
  }
})

cy.get('#condition-Anxiety').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping condition-Anxiety — already checked')
  }
})

cy.get(':nth-child(4) > .p-4 > .grid > .file\\:text-foreground').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Appendix')
    cy.get('.grid > .inline-flex').click()
    cy.get("select[aria-label='Choose the Month']").select('February')
    cy.get("select[aria-label='Choose the Year']").select('2025')
    cy.wait(2000)
    cy.contains('button.rdp-day_button', '12').click({ force: true })
    cy.contains('button', 'Add Surgery').click()
  } else {
    cy.log('⏭ Skipping surgery — already entered')
  }
})

cy.get('[name="medicalHistorySummary"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Cold and Dust Allergy')
  } else {
    cy.log(`⏭ Skipping medicalHistorySummary — already has: "${$el.val()}"`)
  }
})

cy.get('[name="preferredPharmacyName"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('NY Pharma')
  } else {
    cy.log(`⏭ Skipping preferredPharmacyName — already has: "${$el.val()}"`)
  }
})

cy.get('[name="preferredPharmacyPhone"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('+16469805088')
  } else {
    cy.log(`⏭ Skipping preferredPharmacyPhone — already has: "${$el.val()}"`)
  }
})

cy.get('[name="preferredPharmacyAddress.street"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('A-40, Main Street')
  } else {
    cy.log(`⏭ Skipping pharmacy street — already has: "${$el.val()}"`)
  }
})

cy.get('[name="preferredPharmacyAddress.street2"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('366.APT')
  } else {
    cy.log(`⏭ Skipping pharmacy street2 — already has: "${$el.val()}"`)
  }
})

cy.get('[name="preferredPharmacyAddress.city"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('New York')
  } else {
    cy.log(`⏭ Skipping pharmacy city — already has: "${$el.val()}"`)
  }
})

cy.get('#preferredPharmacyAddress\\.state').then($trigger => {
  const current = $trigger.text().trim()
  if (current === '' || current.toLowerCase().includes('select')) {
    cy.wrap($trigger).click({ force: true })
    cy.contains('[role="option"]', 'Alaska', { timeout: 10000 }).click()
  } else {
    cy.log(`⏭ Skipping pharmacy State — already: "${current}"`)
  }
})

cy.get('[name="preferredPharmacyAddress.zipCode"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('12432')
  } else {
    cy.log(`⏭ Skipping pharmacy zipCode — already has: "${$el.val()}"`)
  }
})

cy.get('.hidden > .bg-primary').click({ force: true })
cy.wait(1500)


// -------- Step 6: Reason for Visit --------
cy.get('[name="primaryReasonForVisit"]').then($el => {
  if (!$el.val() || $el.val().trim() === '') {
    cy.wrap($el).type('Cold and Fever')
  } else {
    cy.log(`⏭ Skipping primaryReasonForVisit — already has: "${$el.val()}"`)
  }
})

cy.get('#issueDuration-few_days').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping issueDuration — already checked')
  }
})

cy.get('#previouslyTreated-true').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping previouslyTreated — already checked')
  }
})

clickContinue('#tobaccoUse-NO')
cy.wait(1500)


// -------- Step 7: Lifestyle --------
cy.get('#tobaccoUse-NO').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping tobaccoUse — already checked')
  }
})

cy.get('#alcoholUse-NO').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping alcoholUse — already checked')
  }
})

cy.get('#useRecreationalDrugs-false').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping useRecreationalDrugs — already checked')
  }
})

cy.get('#hasHealthcareBarriers-false').then($el => {
  if (!$el.is(':checked')) {
    cy.wrap($el).click()
  } else {
    cy.log('⏭ Skipping hasHealthcareBarriers — already checked')
  }
})

clickContinue('#agreedToTerms')
cy.wait(1500)


// -------- Step 8: Review & Submit --------
cy.get('#digital-signature').then($el => {
  const isChecked = $el.attr('aria-checked') === 'true' || $el.attr('data-state') === 'checked'
  if (!isChecked) {
    cy.wrap($el).click({ force: true })
  } else {
    cy.log('⏭ Skipping digital-signature — already checked')
  }
})
cy.get('#agreedToTerms').then($el => {
  const isChecked = $el.attr('aria-checked') === 'true' || $el.attr('data-state') === 'checked'
  if (!isChecked) {
    cy.wrap($el).click({ force: true })
  } else {
    cy.log('⏭ Skipping agreedToTerms — already checked')
  }
})

cy.wait(1500)
cy.contains('Submit Form').click({ force: true })
cy.wait(1500)
cy.get('.bg-card').should('be.visible')


  })
})

