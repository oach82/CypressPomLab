/**
 * Page Object: Home Page
 * URL: https://sauce-demo.myshopify.com/
 */
export class HomePage {
  // Selectores
  get productCards(): Cypress.Chainable {
    return cy.get('.product-card, .grid-item, .product')
  }

  get cartLink(): Cypress.Chainable {
    return cy.get('a[href="/cart"]')
  }

  // Acciones
  visit(): void {
    cy.visit('https://sauce-demo.myshopify.com/')
  }

  clickProduct(productName: string): void {
    cy.contains(productName).click()
  }
}

export default new HomePage()
