# API REST com Node.js e Express

Este é um projeto de API REST desenvolvido com Node.js e Express, fornecendo operações CRUD básicas para gerenciamento de usuários.

## Requisitos

- Node.js v22.11.0 ou superior
- npm (Node Package Manager)

## Instalação

1. Clone o repositório:
```bash
git clone [URL_DO_REPOSITÓRIO]
cd pratica
```

2. Instale as dependências:
```bash
npm install
```

## Executando o Projeto

Para iniciar o servidor:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## Endpoints da API

### Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET    | /users   | Lista todos os usuários |
| GET    | /users/:id | Busca um usuário por ID |
| POST   | /users   | Cria um novo usuário |
| PUT    | /users/:id | Atualiza um usuário existente |
| DELETE | /users/:id | Remove um usuário |

### Exemplos de Requisições

#### Criar um Usuário
```http
POST http://localhost:3000/users
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com"
}
```

#### Atualizar um Usuário
```http
PUT http://localhost:3000/users/1
Content-Type: application/json

{
    "name": "John Doe Updated",
    "email": "john.updated@example.com"
}
```

## Estrutura do Projeto

```
.
├── app.js              # Arquivo principal do servidor
├── package.json        # Dependências e scripts
├── controllers/        # Controladores da aplicação
│   └── UsersController.js
├── routes/            # Rotas da API
│   └── users.js
└── request.http       # Arquivo com exemplos de requisições
```

## Desenvolvimento

O projeto utiliza as seguintes tecnologias:
- Express.js como framework web
- Middleware para processamento de JSON
- Sistema de roteamento modular
- Tratamento de erros centralizado

## Scripts Disponíveis

- `npm start`: Inicia o servidor
- `npm test`: Executa os testes (quando implementados)

## Licença

[Sua Licença]
