
# Projeto de Automação de Testes com Cypress

Este projeto tem como objetivo a criação de testes automatizados end-to-end utilizando o framework **Cypress** com geração de dados fake usando **Faker**.

## ✅ Pré-requisitos

Antes de iniciar o projeto, certifique-se de que os seguintes softwares estejam instalados na sua máquina:

- [Node.js (versão LTS)](https://nodejs.org)
- [Git](https://git-scm.com)
- [Visual Studio Code](https://code.visualstudio.com)

## 🚀 Passo a passo de instalação

### 1. Clone ou crie a pasta do projeto

```bash
mkdir nome-do-projeto
cd nome-do-projeto
git init
```

### 2. Inicie o projeto Node.js

```bash
npm init -y
```

### 3. Instale o Cypress

```bash
npm install cypress --save-dev
```

### 4. Abra o Cypress pela primeira vez

```bash
npx cypress open
```

- Selecione **E2E Testing**
- Escolha um navegador (ex: Chrome)
- Clique em **Start E2E Testing in <browser>**
- Rode o primeiro teste de exemplo (`spec.cy.js`)

### 5. Configurar a URL base

Edite o arquivo `cypress.config.js` para incluir sua URL base:

```js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://sua-url-base.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

### 6. Instalar o Faker para dados dinâmicos

Utilize a versão mantida do Faker:

```bash
npm install @faker-js/faker --save-dev
```

#### Exemplo de uso:

```js
import { faker } from '@faker-js/faker';

const nome = faker.person.firstName();
const email = faker.internet.email();
```

---

## 📁 Estrutura de pastas esperada

```bash
nome-do-projeto/
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   ├── support/
│   │   └── commands.js
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🔧 Próximos passos sugeridos

- Criar comandos customizados no `support/commands.js`
- Centralizar os seletores em arquivos separados
- Utilizar variáveis de ambiente
- Integração com CI/CD
- Geração de relatórios (ex: Allure)

---

## 📚 Documentação oficial

- [Cypress Documentation](https://docs.cypress.io)
- [Faker (by @faker-js)](https://www.npmjs.com/package/@faker-js/faker)

---
