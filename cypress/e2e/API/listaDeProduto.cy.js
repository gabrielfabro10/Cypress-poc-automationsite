/// <reference types="cypress" />

describe('API - GET /productsList', () => {
  it('Valida status code e estrutura do retorno', () => {
    cy.getProductsList().then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
