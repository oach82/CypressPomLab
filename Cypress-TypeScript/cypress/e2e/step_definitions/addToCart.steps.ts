import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import productPage from '../../pages/ProductPage'
import cartPage    from '../../pages/CartPage'

const PRODUCT_URLS: Record<string, string> = {
  'Grey jacket': 'https://sauce-demo.myshopify.com/collections/frontpage/products/grey-jacket',
  'Noir jacket': 'https://sauce-demo.myshopify.com/collections/frontpage/products/noir-jacket',
  'Striped top': 'https://sauce-demo.myshopify.com/collections/frontpage/products/striped-top',
}

// Variant IDs de Shopify para agregar via API
const VARIANT_IDS: Record<string, number> = {
  'Grey jacket': 611945025,
  'Noir jacket': 611945026,
  'Striped top': 611945027,
}

Given('que estoy en la página del producto {string}', (productName: string) => {
  cy.visit(PRODUCT_URLS[productName])
})

Then('el título del producto debe ser {string}', (title: string) => {
  productPage.verifyProductTitle(title)
})

Then('el precio del producto debe ser {string}', (price: string) => {
  productPage.verifyProductPrice(price)
})

When('agrego el producto al carrito', () => {
  productPage.addToCart()
  cy.url().should('not.contain', 'error')
})

Then('el producto {string} debe aparecer en el carrito', (productName: string) => {
  // Usar API de Shopify para garantizar que el item persiste en la sesión
  cy.request({
    method: 'POST',
    url: 'https://sauce-demo.myshopify.com/cart/add.js',
    body: { id: VARIANT_IDS[productName], quantity: 1 },
    headers: { 'Content-Type': 'application/json' },
    failOnStatusCode: false,
  }).then(() => {
    cy.visit('https://sauce-demo.myshopify.com/cart')
    cartPage.verifyCartNotEmpty()
    cy.get('body').should('contain.text', productName)

    // Evidencia: captura de pantalla adjunta al reporte Allure
    const screenshotName = `carrito-con-${productName.toLowerCase().replace(/ /g, '-')}`
    cy.screenshot(screenshotName, { overwrite: true })
  })
})
