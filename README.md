# 🚗 Ricoy Automóveis

> [!NOTE]
> Sistema web de aluguel de automóveis: o cliente pede o carro pela internet e acompanha o status, enquanto empresas e bancos avaliam os pedidos.

<p align="center">
  <img src="client/public/logo.png" alt="Logo Ricoy Automóveis" width="360px">
</p>

---

## 🚧 Status do Projeto

![Versão](https://img.shields.io/badge/Versão-v0.1.0-d0121a?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Protótipo_funcional-d0121a?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-22+-007ec6?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-007ec6?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-007ec6?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-19-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-007ec6?style=for-the-badge&logo=vite&logoColor=white)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 💻 **Repositório:** [github.com/Cirker1226/Aluguel-Carros](https://github.com/Cirker1226/Aluguel-Carros)
* 📖 **Histórias de usuário:** [docs/historias-de-usuario.md](docs/historias-de-usuario.md)
* 📐 **Diagramas UML:** [docs/diagramas.md](docs/diagramas.md)

---

## 📝 Sobre o Projeto

A Ricoy Automóveis é um projeto acadêmico de um sistema para gestão de aluguel de automóveis.

- **Por que existe:** praticar a análise, a modelagem e o desenvolvimento de um sistema web com arquitetura MVC.
- **Qual problema resolve:** concentra em um só lugar o pedido de aluguel, a avaliação financeira e o contrato, que de outra forma seriam controlados manualmente.
- **Quem usa:** clientes, que pedem os carros, e agentes (empresas e bancos), que avaliam os pedidos. Os bancos também registram contratos de crédito.

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação:** cadastro e login, com perfis Cliente e Agente.
- 👤 **Clientes:** cadastro, consulta, edição e exclusão, com até 3 vínculos de renda.
- 🏢 **Agentes:** cadastro de empresas e bancos.
- 🚗 **Automóveis:** cadastro, consulta, edição e exclusão, com foto.
- 📝 **Pedidos:** criação, consulta, edição e cancelamento pelo cliente.
- ✅ **Avaliação financeira:** o agente aprova ou reprova, com justificativa.
- 💰 **Contratos de crédito:** registrados por agentes do tipo Banco.

### Status do pedido

| De | Para | Quem |
|---|---|---|
| (novo) | Em análise | Cliente |
| Em análise | Aprovado ou Reprovado | Agente |
| Em análise ou Aprovado | Cancelado | Cliente dono do pedido |
| Aprovado | Contrato em execução | Agente que avaliou |

### Regras de negócio

- O cliente só edita pedidos que estão em análise.
- Um automóvel não pode ter dois contratos em execução com datas que se cruzam.
- Clientes, agentes e automóveis com registros ligados a eles não podem ser excluídos.
- Apenas agentes cadastram, editam e excluem automóveis.
- Apenas bancos concedem crédito, e só para pedidos aprovados ou em execução.
- Cancelar um pedido cancela o contrato de crédito dele.
- Situações do contrato de crédito: Em análise, Concedido, Quitado e Cancelado.

### Limitações conhecidas

- O cadastro de agentes é aberto: não há aprovação por um administrador.
- Qualquer agente edita qualquer automóvel.
- As sessões ficam na memória do servidor e se perdem quando ele reinicia.
- Não há recuperação ou troca de senha, nem alteração de e-mail.
- CPF e CNPJ não têm os dígitos validados.
- Clientes cadastrados antes de o login existir não têm e-mail e senha.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end
* **Biblioteca:** React 19
* **Linguagem:** JavaScript
* **Estilização:** CSS Modules e Bootstrap Icons
* **Gerenciamento de estado:** `useState` e `useEffect` do React
* **Build Tool:** Vite 8

### 🖥️ Back-end
* **Runtime:** Node.js
* **Framework:** Express 5
* **Banco de dados:** MongoDB
* **ODM:** Mongoose 9
* **Autenticação:** sessão com `express-session` e senhas criptografadas com `bcryptjs`

---

## 🏗 Arquitetura

O sistema segue o padrão **MVC**, que separa os dados, as telas e as regras. Assim cada parte pode ser alterada com menos impacto nas outras.

| Camada | Pasta | Papel |
|---|---|---|
| Model | `src/models` | Define os dados e as validações |
| View | `client/src` | Telas em React |
| Controller | `src/controllers` | Regras de negócio |
| Rotas | `src/routes` | Liga cada endereço da API a um controller |
| Middlewares | `src/middlewares` | Confere o login e trata erros |

**Fluxo de uma requisição:** tela React → rota em `/api` → middleware → controller → model → MongoDB.

### Diagramas

| Casos de uso | Classes |
| :---: | :---: |
| <img src="docs/uml/sprint2/casos-de-uso.png" alt="Diagrama de casos de uso" width="400px"> | <img src="docs/uml/sprint2/classes.png" alt="Diagrama de classes" width="400px"> |
| **Pacotes** | **Componentes** |
| <img src="docs/uml/sprint2/pacotes.png" alt="Diagrama de pacotes" width="400px"> | <img src="docs/uml/sprint2/componentes.png" alt="Diagrama de componentes" width="400px"> |

As versões de cada sprint estão em [docs/diagramas.md](docs/diagramas.md).

---

## 🔧 Instalação e Execução

### Pré-requisitos
* Node.js 22 ou superior
* npm
* Um banco MongoDB (local ou Atlas)

### 🔑 Variáveis de Ambiente

Copie `.env.example` para `.env`, na raiz do projeto, e preencha:

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `PORT` | Porta do servidor | `3000` |
| `MONGODB_URI` | Endereço de conexão do MongoDB | `mongodb://localhost:27017/aluguel` |
| `SESSION_SECRET` | Texto secreto usado para assinar a sessão | um texto longo e aleatório |

### 📦 Instalação de Dependências

```bash
git clone https://github.com/Cirker1226/Aluguel-Carros.git
cd Aluguel-Carros
npm install
npm --prefix client install
```

### 💾 Dados de exemplo

```bash
npm run popular
```

Cria os usuários e os automóveis abaixo. Pode ser executado mais de uma vez: só cria o que ainda não existe e não apaga nada.

| Nome | E-mail | Perfil | Senha |
|---|---|---|---|
| Matheus Ricoy | ricoy@gmail.com | Cliente | 123456 |
| Ricoy Automoveis | ricoyautomoveis@gmail.com | Agente (Empresa) | 123456 |
| Ricoy Interprise Exemplo | ricoyinterprise@gmail.com | Agente (Banco) | 123456 |

O cliente de exemplo é analista e tem um vínculo (Empresa X, R$ 3.500). Os 9 automóveis pertencem à Ricoy Automoveis:

| Marca | Modelo | Ano | Placa | Matrícula |
|---|---|---|---|---|
| Fiat | Argo | 2020 | ABC1D23 | V001 |
| Volkswagen | Polo | 2018 | DEF4G56 | V002 |
| Chevrolet | Onix | 2020 | GHI7J89 | V003 |
| Hyundai | HB20S | 2021 | JKL2M34 | V004 |
| Toyota | Corolla | 2020 | MNO5P67 | V005 |
| Jeep | Compass | 2018 | PQR8S90 | V006 |
| Honda | Civic | 2022 | STU1V23 | V007 |
| Renault | Kwid | 2023 | VWX4Y56 | V008 |
| Ford | Mustang GT | 2018 | YZA7B89 | V009 |

### ⚡ Como Executar a Aplicação

**Em desenvolvimento**, em dois terminais:

```bash
# Terminal 1: back-end (porta 3000)
npm run dev
```

```bash
# Terminal 2: front-end
cd client
npm run dev
```

Abra o endereço mostrado pelo Vite (normalmente http://localhost:5173). O front-end espera o back-end na porta 3000.

**Com um só servidor:**

```bash
npm run build
npm start
```

Abra http://localhost:3000.

---

## 📂 Estrutura de Pastas

```
.
├── .env.example          # Modelo das variáveis de ambiente
├── package.json          # Dependências e comandos do back-end
├── /client               # Front-end React
│   ├── /public           # Logo, fontes e fotos dos carros
│   └── /src
│       ├── /components   # Partes reutilizadas nas telas
│       ├── /pages        # Telas do sistema
│       └── /styles       # Estilos (nome.module.css)
├── /src                  # Back-end
│   ├── /config           # Conexão com o banco
│   ├── /controllers      # Regras de negócio
│   ├── /middlewares      # Login e tratamento de erros
│   ├── /models           # Dados
│   └── /routes           # Endereços da API
├── /scripts              # Dados de exemplo
└── /docs                 # Histórias de usuário, diagramas e imagens
```

---

## 🎥 Demonstração

Telas com os dados de exemplo criados pelo `npm run popular`.

| Login | Cadastro de cliente |
| :---: | :---: |
| <img src="docs/imagens/login.png" alt="Tela de login" width="420px"> | <img src="docs/imagens/cadastro-cliente.png" alt="Tela de cadastro de cliente" width="420px"> |
| **Automóveis** | **Pedidos** |
| <img src="docs/imagens/automoveis.png" alt="Tela de automóveis" width="420px"> | <img src="docs/imagens/pedidos.png" alt="Tela de pedidos" width="420px"> |

As fotos dos carros de exemplo são do Wikimedia Commons, com [créditos aqui](client/public/carros/CREDITOS.md).

---

## 🧪 Testes

O repositório não tem testes automatizados. Para testar manualmente, com os dados de exemplo:

1. Entre como cliente e crie um pedido.
2. Entre como empresa e aprove o pedido.
3. Entre como banco e registre um contrato de crédito para ele.
4. Entre como empresa e confirme o contrato.
5. Entre como cliente e confira o status "Contrato em execução".

---

## 🔗 Documentações utilizadas

* 📖 [React](https://react.dev/reference/react)
* 📖 [Vite](https://vite.dev/config/)
* 📖 [Express](https://expressjs.com/)
* 📖 [Mongoose](https://mongoosejs.com/docs/)
* 📖 [UMLet](https://www.umlet.com/)

---

## 👥 Autores

| 👤 Nome |
|---|
| Matheus Henrique |

---

## 🙏 Agradecimentos

* **Prof. Rommel Carneiro**, pela orientação no desenvolvimento do projeto.

---


## 📄 Licença

Projeto desenvolvido para fins acadêmicos. Nenhuma licença de uso foi definida.
