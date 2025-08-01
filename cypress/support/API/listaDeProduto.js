Cypress.Commands.add('getProductsList', () => {
  cy.request({
    method: 'GET',
    url: '/api/productsList',
    failOnStatusCode: false // Opcional: evita que o teste falhe automaticamente com status diferente de 2xx
  });
});
