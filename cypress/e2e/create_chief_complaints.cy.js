describe('View chief complaint Test', () => {

  beforeEach(() => {
    cy.login()
  })

  // ===== Random Chief Complaint Generator =====
  const getRandomComplaint = () => {
    const complaints = [
      'Shortness of breath',
      'Chest pain',
      'Severe headache',
      'Dizziness',
      'Abdominal pain',
      'Fever and chills',
      'Fatigue',
      'Nausea and vomiting'
    ]

    return complaints[Math.floor(Math.random() * complaints.length)]
  }

  it('should create chief complaint', () => {

    const complaint1 = getRandomComplaint()
    const complaint2 = getRandomComplaint()

    cy.visit('https://stage.medworkforce.ai/input-management/doctor')

    cy.get('.flex-1 > .font-semibold')
      .should('be.visible')
      .click()

    cy.contains('button', 'Add complaint')
      .should('be.visible')
      .click()

    // FIRST complaint input (replaces XPath)
    cy.get("input[placeholder='e.g. Headache']:visible")
      .first()
      .should('be.visible')
      .type(complaint1)

    // SECOND complaint input (replaces XPath)
    cy.get('input')
      .filter(':visible')
      .eq(1)
      .type(complaint2)

    // Submit button (replaces absolute XPath)
    cy.get('body')
      .contains('button', 'Save')
      .click()
  })
})