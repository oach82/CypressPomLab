/**
 * Page Object: Product Detail Page
 * URL: https://sauce-demo.myshopify.com/collections/frontpage/products/:product
 */
export class ProductPage {
  // Selectores
  get productTitle(): Cypress.Chainable {
    return cy.get('h1.product-title, h1')
  }

  get productPrice(): Cypress.Chainable {
    return cy.get('.product-price, .price')
  }

  get cartCount(): Cypress.Chainable {
    return cy.get('a[href="/cart"]')
  }

  // Acciones
  addToCart(): void {
    cy.get('form[action="/cart/add"] button[type="submit"], form[action*="cart"] input[type="submit"]')
      .first()
      .click()
  }

  verifyProductTitle(title: string): void {
    this.productTitle.should('contain.text', title)
  }

  verifyProductPrice(price: string): void {
    this.productPrice.should('contain.text', price)
  }
}

export default new ProductPage()
