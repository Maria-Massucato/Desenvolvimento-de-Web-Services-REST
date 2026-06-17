# Gerenciamento de Carteiras de Criptomoedas

## Atividade Avaliativa – Desenvolvimento de Web Services REST

**Disciplina:** Tecnologia de Informação para Internet
**Curso:** Análise e Desenvolvimento de Sistemas
**Tecnologias utilizadas:** Node.js, Express.js, HTML, CSS e JavaScript

---

# 1. Introdução

O presente projeto consiste no desenvolvimento de um Web Service REST para gerenciamento de carteiras de criptomoedas. O sistema foi desenvolvido utilizando a plataforma Node.js juntamente com o framework Express.js, permitindo que clientes realizem operações por meio de requisições HTTP e recebam respostas no formato JSON.

O sistema foi elaborado com foco na simplicidade, organização do código e facilidade de manutenção, implementando as principais operações de gerenciamento de carteiras digitais.

---

# 2. Objetivo

Desenvolver uma API REST capaz de realizar o gerenciamento de carteiras de criptomoedas, oferecendo funcionalidades de criação, consulta, atualização e exclusão de carteiras, além de recursos adicionais que agregam valor ao sistema.

---

# 3. Tecnologias Utilizadas

Durante o desenvolvimento do projeto foram utilizadas as seguintes tecnologias:

- **Node.js** – Ambiente de execução JavaScript.
- **Express.js** – Framework para criação da API REST.
- **HTML5** – Estrutura da interface do usuário.
- **CSS3** – Estilização da interface.
- **JavaScript** – Comunicação entre o frontend e a API.
- **JSON** – Formato utilizado para troca de informações entre cliente e servidor.

---

# 4. Funcionalidades Implementadas

O sistema contempla todas as funcionalidades solicitadas na atividade, incluindo operações CRUD e funcionalidades adicionais.

## CRUD de Carteiras

- Criar uma nova carteira.
- Listar todas as carteiras cadastradas.
- Consultar uma carteira específica.
- Atualizar informações da carteira.
- Excluir uma carteira.

## Gerenciamento de Criptomoedas

- Adicionar criptomoedas à carteira.
- Remover criptomoedas.
- Consultar saldo disponível.

## Transferências

- Transferência de criptomoedas entre carteiras.

## Histórico de Transações

Cada operação realizada gera automaticamente um registro contendo:

- Tipo da operação;
- Data e horário;
- Quantidade movimentada;
- Descrição da transação.

---

# 5. Funcionalidades Extras

Além das funcionalidades obrigatórias, foram implementados recursos adicionais.

## Compra Simulada

Permite realizar uma compra fictícia de criptomoedas utilizando valores simulados de mercado.

## Venda Simulada

Permite realizar uma venda fictícia de criptomoedas, atualizando automaticamente os saldos da carteira.

Essas funcionalidades simulam o comportamento de uma corretora de criptomoedas sem a necessidade de integração com APIs externas.

---

# 6. Estrutura do Projeto

```text
crypto-wallet-api/

│── data/
│     storage.json

│── models/
│     wallet.js

│── routes/
│     wallets.js
│     exchange.js

│── public/
│     index.html
│     styles.css
│     app.js

│── server.js
│── package.json
│── README.md
```

---

# 7. Modelagem

O sistema foi desenvolvido utilizando duas entidades principais.

## Wallet

Representa uma carteira de criptomoedas.

Atributos:

- id
- name
- balances
- transactions

## Transaction

Representa uma movimentação realizada na carteira.

Atributos:

- type
- symbol
- amount
- description
- date

---

# 8. Persistência dos Dados

Os dados são armazenados em um arquivo JSON localizado em:

```text
data/storage.json
```

Essa abordagem foi adotada por ser suficiente para fins acadêmicos, eliminando a necessidade de um banco de dados relacional ou NoSQL.

---

# 9. Como Executar o Projeto

## Instalação das dependências

```bash
npm install
```

## Inicialização do servidor

```bash
npm start
```

Após iniciar o servidor, a aplicação poderá ser acessada em:

```text
http://localhost:3000
```

---

# 10. Endpoints Disponíveis

| Método | Endpoint              | Descrição                |
| ------ | --------------------- | ------------------------ |
| GET    | /wallets              | Lista todas as carteiras |
| GET    | /wallets/:id          | Consulta uma carteira    |
| POST   | /wallets              | Cria uma carteira        |
| PUT    | /wallets/:id          | Atualiza uma carteira    |
| DELETE | /wallets/:id          | Remove uma carteira      |
| POST   | /wallets/:id/deposit  | Adiciona criptomoedas    |
| POST   | /wallets/:id/withdraw | Remove criptomoedas      |
| POST   | /wallets/transfer     | Realiza transferência    |
| GET    | /wallets/:id/history  | Consulta histórico       |
| POST   | /exchange/buy         | Compra simulada          |
| POST   | /exchange/sell        | Venda simulada           |

---

# 11. Possíveis Melhorias

Como evolução do projeto, podem ser implementadas as seguintes funcionalidades:

- Integração com APIs reais de criptomoedas;
- Autenticação e controle de usuários;
- Banco de dados MySQL ou MongoDB;
- Criptografia de informações sensíveis;
- Dashboard com gráficos em tempo real;
- Consulta de cotações atualizadas;
- Cadastro de múltiplos usuários;
- Testes automatizados da API.

---

# 12. Conclusão

O desenvolvimento deste projeto permitiu aplicar os conceitos de Web Services REST, comunicação HTTP, manipulação de dados em formato JSON e organização de aplicações utilizando Node.js e Express.js.

Além das operações básicas de CRUD, foram implementadas funcionalidades adicionais, como transferência entre carteiras, histórico de transações e simulação de compra e venda de criptomoedas, tornando a aplicação mais completa e próxima de um sistema real.

O projeto atende aos requisitos propostos na atividade e demonstra a aplicação prática dos conceitos estudados durante a disciplina.
