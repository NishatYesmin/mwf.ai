const getRandomDoctor = () => {
  const random = Math.floor(Math.random() * 100000)

  return {
    email: `dr${random}@yopmail.com`,
    password: 'Ni@123456789',
    firstName: `Dr${random}`,
    lastName: `Ashraf${random}`,
    displayName: `Dr. Ashraf${random}`,
    phone: `+8801${Math.floor(600000000 + Math.random() * 399999999)}`,
    license: `${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    npi: `${Math.floor(1000000000 + Math.random() * 9000000000)}`
  }
}


// ===== Test =====
describe('Create Doctor Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create doctor', () => {

    const doc = getRandomDoctor()

    cy.visit('https://stage.medworkforce.ai/doctors') 

    cy.get('body')
      .should('not.have.css', 'pointer-events', 'none')

    cy.contains('button', 'Create Doctor').click()

    //Personal Info:
    cy.get("input[placeholder='doctor@example.com']").type(doc.email)
    cy.get("input[placeholder='Password']").type(doc.password)
    cy.get("input[placeholder='First name']").type(doc.firstName)
    cy.get("input[placeholder='Last name']").type(doc.lastName)
    cy.get("input[placeholder='Dr. John Doe']").type(doc.displayName)
    cy.get("input[placeholder='Mobile number']").type(doc.phone)

  
    cy.xpath("//button[@aria-controls='radix-_r_g_']").click()
    cy.get('select[aria-label="Choose the Year"]').select('1990')
    cy.get('[data-day="1990-04-12"] > .cursor-pointer')
    cy.contains('button', '6').should('be.visible').click()
    cy.wait(1500)

// Profile Photo
    cy.fixture('image.jpg', 'binary')
  .then(Cypress.Blob.binaryStringToBlob)
  .then(blob => {
    const file = new File([blob], 'image.jpg', { type: 'image/jpeg' })
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(file)

    cy.contains('Profile Photo').parent().find('input[type="file"]')
      .then($input => {
        const inputEl = $input[0]
        inputEl.files = dataTransfer.files
        inputEl.dispatchEvent(new Event('change', { bubbles: true }))
      })
  })


    //Professional Info:
    cy.get('.grid-cols-2 > :nth-child(1) > .inline-flex').click()
    cy.contains('Cardiology').click()

    cy.get("input[placeholder='e.g. MD, DO']").type('MBBS')
    cy.get("input[placeholder='e.g. Harvard Medical School']").type('Harvard Medical School')
    cy.get("input[placeholder='e.g. 5']").type('10')
    cy.xpath('//*[@id="boardCertified"]').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[2]/div[2]/div[9]/input').type('English')

    //License & Authority:
    cy.contains('label', 'License Number')
      .parent()
      .find('input')
      .type(doc.license)

    cy.get(':nth-child(4) > .inline-flex').click()
    cy.get('select').last().select('2030')
    cy.contains('button', '17').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[4]/div[2]/div[6]/input').type('AB237467823')
   
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[4]/div[2]/div[7]/button').should('be.visible').click()
    cy.get('select').last().select('2030')
    cy.contains('button', '15').click()
    cy.get("input[placeholder*='NPI']").type(doc.npi)

    cy.contains('License Document').parent().find('input[type="file"]').selectFile('cypress/fixtures/sample.pdf', { force: true })
    cy.contains('DEA Document').parent().find('input[type="file"]').selectFile('cypress/fixtures/sample.pdf', { force: true })
    cy.wait(2000)

    //Credentialing & Insurance:
    cy.get("input[placeholder='e.g. 100']").clear().type('100', { force: true })
    cy.get("input[placeholder='e.g. 50']").clear().type('5', { force: true })
    
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[3]/button').click()
    cy.wait(2000)
    
  
    cy.log(`Doctor Created: ${doc.email}`)
    cy.wait(2000)
    
    //Doctor Schedule
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div/div[3]/div/table/tbody/tr[1]/td[7]/div/button[2]').click()
    cy.wait(1500)
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[1]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[2]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[4]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[3]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[5]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[6]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[1]/div[7]/div[2]/button').click()
    cy.xpath('/html/body/div[2]/div/div[2]/div/main/div/div[2]/div[2]/button').click()
    cy.wait(1500)


  })
})