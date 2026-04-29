// describe('Create Insurance Providers Test', () => {
describe('Create Insurance Providers Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should create Insurance Providers', () => {

    const randomString = Math.random().toString(36).substring(2, 7)
    const randomNumber = Math.floor(1000000000 + Math.random() * 9000000000)

    const name = `Provider_${randomString}`
    const email = `test_${randomString}@yopmail.com`
    const phone = `+8801${Math.floor(100000000 + Math.random() * 900000000)}`
    const naic = `${randomNumber}`

    cy.visit('https://stage.medworkforce.ai/insurance/providers')

    cy.contains('button', 'Create Provider').click()

    cy.wait(1000)

    cy.xpath('/html/body/div[4]/div[2]/div[1]/input').type(name)
    cy.xpath('/html/body/div[4]/div[2]/div[2]/input').type(email)
    cy.xpath('/html/body/div[4]/div[2]/div[3]/input').type(naic)
    cy.xpath('/html/body/div[4]/div[2]/div[4]/input').type('232/A Main Street')
    cy.xpath('/html/body/div[4]/div[2]/div[5]/input').type(phone)
    cy.xpath('/html/body/div[4]/div[2]/div[6]/input').type('https://stage.medworkforce.ai/')
    cy.fixture('sample.png', 'base64').then(fileContent => {
    cy.get('input[type="file"]').selectFile({
    contents: Cypress.Buffer.from(fileContent, 'base64'),
    fileName: 'sample.png',
    mimeType: 'image/png'
  })
})
    cy.wait(3000)
    cy.get('.justify-end > .inline-flex').click()
    cy.wait(3000)
  })

})