import { faker } from '@faker-js/faker';

describe('Testa cadastros', () => {
  // Geração de dados dinâmicos com Faker
  const nomeFake = faker.person.fullName();
  const emailFake = faker.internet.email(nomeFake);
  const senha = faker.internet.password({ length: 12, memorable: true });
  const dadosEndereco = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.phone.number('##9########')
  };

  beforeEach(() => {
    cy.visit('/login');
  });

  it('Valida email já utilizado', () => {
    cy.validaEmailJaUtilizado();
  });

  it('Cria a conta com sucesso com comandos customizados e dados Faker', () => {
    cy.preencherCadastroInicial(nomeFake, emailFake);
    cy.preencherInformacoesConta(senha);
    cy.preencherEndereco(dadosEndereco);
    cy.verificarContaCriada();
  });
});
