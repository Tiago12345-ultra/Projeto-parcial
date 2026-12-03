
# Biblioteca e Empréstimo de Livros

Aplicação web para organizar livros, leitores e empréstimos de uma biblioteca, permitindo cadastrar, consultar, editar e excluir informações.

## Tecnologias utilizadas

### Backend
- Node.js
- Express
- MongoDB
- Docker
- JavaScript

### Frontend
- React
- Vite
- JavaScript
- CSS

### Testes
- Vitest
- React Testing Library
- Jest DOM
- jsdom

## Estrutura do projeto

```text
Projeto-parcial/
├── backend/
│   ├── src/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   ├── .env.example
│   └── package.json
└── README.md
```

## Como executar o projeto

É necessário ter Node.js e Docker instalados.

### 1. Configurar o backend

Entre na pasta do backend:

```bash
cd backend
npm install
```

Crie o arquivo `.env`:

```bash
cp .env.example .env
```

Inicie o MongoDB:

```bash
npm run db:up
```

Inicie a API:

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`.

### 2. Configurar o frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
npm install
```

Crie o arquivo `.env`:

```bash
cp .env.example .env
```

Inicie a aplicação:

```bash
npm run dev
```

O frontend ficará disponível em `http://localhost:5173`.

## Funcionalidades

- Listagem de livros.
- Cadastro de livros.
- Edição de livros.
- Exclusão de livros.
- Pesquisa local de livros.
- Validação dos campos do formulário.
- Gerenciamento de leitores.
- Registro de empréstimos e devoluções.

## API

A API utiliza Express para receber as requisições e MongoDB para armazenar os dados.

### Rotas de livros

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/v1/livros` | Lista os livros |
| POST | `/api/v1/livros` | Cadastra um livro |
| GET | `/api/v1/livros/:id` | Busca um livro |
| PUT | `/api/v1/livros/:id` | Atualiza um livro |
| DELETE | `/api/v1/livros/:id` | Exclui um livro |

### Rotas de leitores

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/v1/leitores` | Lista os leitores |
| POST | `/api/v1/leitores` | Cadastra um leitor |
| GET | `/api/v1/leitores/:id` | Busca um leitor |
| PUT | `/api/v1/leitores/:id` | Atualiza um leitor |
| DELETE | `/api/v1/leitores/:id` | Exclui um leitor |

### Rotas de empréstimos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/v1/emprestimos` | Lista os empréstimos |
| GET | `/api/v1/emprestimos/leitor/:id` | Lista empréstimos de um leitor |
| POST | `/api/v1/emprestimos` | Registra um empréstimo |
| PUT | `/api/v1/emprestimos/:id/devolucao` | Registra uma devolução |

### Exemplo de resposta JSON

A rota `GET /api/v1/livros` retorna os livros cadastrados. Para obter uma resposta real, execute a API e utilize:

```bash
curl http://localhost:3000/api/v1/livros
```

Exemplo real retornado pela API após o cadastro de um livro:

```json
{
  "data": [
    {
      "id": "6b10efd4c1c807accae23fa0",
      "titulo": "dom casmurro",
      "autor": "machado de assis",
      "ano": 1899,
      "genero": "romance"
    }
  ],
  "meta": {
    "total": 1
  }
}
```

## MongoDB e documentos

O MongoDB é um banco de dados NoSQL que armazena informações em documentos no formato BSON, semelhante ao JSON. Esses documentos ficam organizados em coleções, que são parecidas com as tabelas dos bancos de dados relacionais.

Diferentemente de um banco SQL, que organiza os dados em tabelas com linhas e colunas, o MongoDB permite armazenar documentos com estruturas mais flexíveis.

No MongoDB, cada documento possui um campo `_id`, que identifica aquele registro. Normalmente, esse identificador é um ObjectId, representado por uma sequência hexadecimal de 24 caracteres. Já em bancos SQL, é comum utilizar identificadores numéricos, como `1`, `2` e `3`.

Neste projeto, o backend converte o `_id` do MongoDB para uma propriedade `id` em formato de texto antes de enviar os dados ao frontend.

No exemplo apresentado, o identificador do livro possui 24 caracteres hexadecimais, pois foi gerado pelo MongoDB. Diferentemente dos identificadores numéricos utilizados pelo JSONPlaceholder, esse identificador é enviado ao frontend como uma string.

## Testes

Para executar os testes do frontend:

```bash
cd frontend
npm test
```

Para gerar a versão de produção:

```bash
npm run build
```

## Variáveis de ambiente

### Backend

| Variável | Descrição |
|---|---|
| `PORT` | Porta utilizada pelo servidor |
| `MONGODB_URI` | Endereço de conexão com o MongoDB |
| `MONGODB_DB_NAME` | Nome do banco de dados |

### Frontend

| Variável | Descrição |
|---|---|
| `VITE_API_URL` | Endereço da API utilizada pela aplicação |

Os arquivos `.env` não devem ser enviados ao GitHub. Utilize os arquivos `.env.example` como modelo.
