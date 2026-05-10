# 🧪 Testes E2E com Cypress + API + Dados Dinâmicos

Este projeto demonstra uma abordagem mais avançada de automação de testes utilizando **Cypress**, integrando **API + UI** e geração de dados dinâmicos para garantir testes mais confiáveis, independentes e escaláveis.

Aqui o foco não é apenas validar interface, mas sim **testar fluxos completos do sistema**, desde a criação do usuário até ações dentro da aplicação.

---

## 🎯 Objetivo

Validar cenários reais de uso do sistema:

* Cadastro de usuário via API
* Login com credenciais dinâmicas
* Tratamento de erro de autenticação
* Interação com funcionalidades após login (ex: carrinho)

---

## 🏗️ Arquitetura do Projeto

### 📁 `support/factory`

Responsável pela criação de dados dinâmicos.

* `fake_cadastro.js`

  * Função `createUser()`

✔ Gera usuários únicos a cada execução
✔ Evita conflitos de dados
✔ Simula comportamento real

---

### 📁 `commands`

Custom commands utilizados:

* `cy.fillLogin(user)`
* `cy.submitLogin()`

✔ Separação de responsabilidades
✔ Código mais limpo e reutilizável


### ✅ Cadastro + Login com sucesso

* Cria usuário via API (`cy.request`)
* Realiza login pela interface
* Valida mensagem de sucesso


✔ Teste híbrido (API + UI)
✔ Mais rápido e confiável que criar via interface

---

### ❌ Login com senha inválida

* Gera usuário com senha inválida
* Tenta autenticação
* Valida mensagem de erro

✔ Validação de regra de negócio

---

### 🛒 Remoção de itens do carrinho

* Cria usuário via API
* Realiza login
* Navega até o carrinho
* Remove item
* Valida que o produto não está mais presente

✔ Teste de fluxo completo pós-login
✔ Valida comportamento do sistema e não apenas UI

---

## 🧠 Boas Práticas Aplicadas

* Uso de **API para setup de dados** (`cy.request`)
* Geração de dados dinâmicos (**factory pattern**)
* Separação de ações com **custom commands**
* Testes independentes (sem dependência entre si)
* Validação de fluxos reais do usuário
* Redução de flakiness (testes mais estáveis)

---

## 🔍 Técnicas Avançadas Utilizadas

🔗 Integração API + UI

🧬 Factory Pattern

---

### ⚡ Testes mais performáticos

* Evita etapas desnecessárias na UI
* Foco direto na validação

---

## 📌 Diferenciais do Projeto

Este projeto demonstra um nível mais avançado de QA Automation:

* Testes híbridos (API + UI)
* Uso de factory para dados dinâmicos
* Estrutura pensada para escala
* Redução de flakiness
* Simulação de cenários reais de produção

---