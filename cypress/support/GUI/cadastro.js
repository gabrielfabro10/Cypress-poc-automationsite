// cypress/support/commands.js
Cypress.Commands.add('preencherCadastroInicial', (nome, email) => {
  cy.get('[data-qa="signup-name"]').type(nome).should('have.value', nome);
  cy.get('[data-qa="signup-email"]').type(email).should('have.value', email);
  cy.get('[data-qa="signup-button"]').click();
});

Cypress.Commands.add('preencherInformacoesConta', (senha) => {
  cy.contains('Title').should('be.visible');
  cy.get('#id_gender1').check().should('be.checked');
  cy.get('[data-qa="password"]').type(senha);
  cy.get('select[data-qa="days"]').select('2');
  cy.get('#newsletter').check().should('be.checked');
  cy.get('#optin').check().should('be.checked');
});

Cypress.Commands.add('preencherEndereco', (dados) => {
  cy.get('[data-qa="first_name"]').type(dados.firstName);
  cy.get('[data-qa="last_name"]').type(dados.lastName);
  cy.get('[data-qa="company"]').type(dados.company);
  cy.get('[data-qa="address"]').type(dados.address1);
  cy.get('[data-qa="address2"]').type(dados.address2);
  cy.get('[data-qa="country"]').select('Canada');
  cy.get('[data-qa="state"]').type(dados.state);
  cy.get('[data-qa="city"]').type(dados.city);
  cy.get('[data-qa="zipcode"]').type(dados.zipcode);
  cy.get('[data-qa="mobile_number"]').type(dados.mobileNumber);
});

Cypress.Commands.add('verificarContaCriada', () => {
  cy.get('[data-qa="create-account"]').click();
  cy.url().should('eq', 'https://automationexercise.com/account_created');
  cy.contains('Account Created!').should('be.visible');
  cy.contains('Congratulations! Your new account has been successfully created!').should('be.visible');
  cy.contains('You can now take advantage of member privileges to enhance your online shopping experience with us.').should('be.visible');
});

Cypress.Commands.add('validaEmailJaUtilizado', () => {
  cy.get('[data-qa="signup-name"]').type('Titi Sauro').should('have.value', 'Titi Sauro');
  cy.get('[data-qa="signup-email"]').type('teste@teste.teste');
  cy.get('[data-qa="signup-button"]').click();
  cy.get('[data-qa="signup-button"]').should('be.visible');
});


