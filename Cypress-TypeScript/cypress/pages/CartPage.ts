/**
 * Page Object: Cart Page
 * URL: https://sauce-demo.myshopify.com/cart
 */
export class CartPage {
  // Selectores
  get cartTitle(): Cypress.Chainable {
    return cy.get('h1, .cart-title')
  }

  get checkoutButton(): Cypress.Chainable {
    return cy.get('input[name="checkout"], button[name="checkout"]')
  }

  // Acciones
  visit(): void {
    cy.visit('https://sauce-demo.myshopify.com/cart')
  }

  verifyItemInCart(productName: string): void {
    // Verificar que el nombre del producto aparece en algún lugar de la página del carrito
    cy.contains(productName).should('be.visible')
  }

  verifyCartNotEmpty(): void {
    // El carrito no está vacío si no aparece el mensaje de carrito vacío
    cy.get('body').should('not.contain.text', 'cart is currently empty')
  }
}

export default new CartPage()
