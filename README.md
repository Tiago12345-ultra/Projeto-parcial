# API da Biblioteca

API REST para gerenciar o acervo, os leitores e os empréstimos de uma biblioteca. Foi desenvolvida com Node.js, Express 5 e MongoDB, seguindo a arquitetura MVC em camadas: **routes → controllers → services → models**.

As regras de negócio ficam nos services: limite de empréstimos por leitor, prazo de devolução, redução de prazo para quem devolveu com atraso e bloqueio automático de leitores com atraso prolongado.

## Integrantes

- Nome do aluno 1
- Nome do aluno 2

## Tecnologias

- Node.js
- Express 5
- MongoDB (driver oficial `mongodb`)
- Docker e Docker Compose
- dotenv

## Pré-requisitos

- Node.js (versão LTS)
- Docker Desktop

## Como executar

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd <pasta-do-projeto>/backend

# 2. Instale as dependências
npm install

# 3. Crie o arquivo de variáveis de ambiente
cp .env.example .env

# 4. Suba o MongoDB no Docker
npm run db:up

# 5. Inicie o servidor
npm start
```

O servidor sobe em `http://localhost:3000`. Para testar:

```bash
curl http://localhost:3000/
# {"mensagem":"API da Biblioteca funcionando!"}
```

## Variáveis de ambiente

Definidas no arquivo `backend/.env`:

| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta do servidor | `3000` |
| `MONGODB_URI` | Endereço de conexão com o MongoDB | `mongodb://localhost:27017` |
| `MONGODB_DB_NAME` | Nome do banco de dados | `biblioteca` |

O arquivo `.env` não vai para o repositório. Use `.env.example` como modelo.

## Scripts disponíveis

| Comando | Função |
|---|---|
| `npm start` | Inicia o servidor |
| `npm run db:up` | Sobe o container do MongoDB |
| `npm run db:down` | Para o container do MongoDB |
| `npm run db:logs` | Mostra os logs do MongoDB |

O container usa `restart: unless-stopped`, então ele volta sozinho quando o Docker é iniciado.

## Endpoints

### Geral

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica se a API está no ar |

### Livros: `/livros`

| Método | Rota | Descrição | Corpo (JSON) |
|---|---|---|---|
| GET | `/livros` | Lista todos os livros | — |
| POST | `/livros` | Cadastra um livro | `titulo`, `autor`, `ano`, `genero` |
| GET | `/livros/:id` | Busca um livro pelo id | — |
| PUT | `/livros/:id` | Atualiza campos do livro (parcial) | Qualquer um de: `titulo`, `autor`, `ano`, `genero` |
| DELETE | `/livros/:id` | Remove um livro | — |

### Leitores: `/leitores`

| Método | Rota | Descrição | Corpo (JSON) |
|---|---|---|---|
| GET | `/leitores` | Lista todos os leitores | — |
| POST | `/leitores` | Cadastra um leitor | `nome`, `email` |
| GET | `/leitores/:id` | Busca um leitor pelo id | — |
| PUT | `/leitores/:id` | Atualiza nome ou e-mail (parcial) | `nome` e/ou `email` |
| DELETE | `/leitores/:id` | Remove um leitor | — |

### Empréstimos: `/emprestimos`

| Método | Rota | Descrição | Corpo (JSON) |
|---|---|---|---|
| GET | `/emprestimos` | Lista todos os empréstimos | — |
| GET | `/emprestimos/leitor/:id` | Lista os empréstimos de um leitor | — |
| POST | `/emprestimos` | Registra um empréstimo | `leitorId`, `livroId` |
| PUT | `/emprestimos/:id/devolucao` | Registra a devolução | `dataDevolucao` (opcional, ISO 8601) |

## Códigos de resposta

| Código | Quando acontece |
|---|---|
| 200 | Consulta, atualização, exclusão ou devolução realizada |
| 201 | Recurso criado |
| 400 | Leitor já tem 3 empréstimos ativos, ou empréstimo já foi devolvido |
| 403 | Leitor bloqueado |
| 404 | Livro, leitor ou empréstimo não encontrado |
| 500 | Erro interno do servidor |

As respostas de erro têm o formato `{ "mensagem": "..." }`.

## Exemplos de uso

**Cadastrar um livro**

```bash
curl -X POST http://localhost:3000/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Dom Casmurro","autor":"Machado de Assis","ano":1899,"genero":"Romance"}'
```

**Registrar um empréstimo**

```bash
curl -X POST http://localhost:3000/emprestimos \
  -H "Content-Type: application/json" \
  -d '{"leitorId":"ID_DO_LEITOR","livroId":"ID_DO_LIVRO"}'
```

**Registrar a devolução**

```bash
curl -X PUT http://localhost:3000/emprestimos/ID_DO_EMPRESTIMO/devolucao
```

## Regras de negócio

| Regra | Detalhe |
|---|---|
| Prazo padrão | 7 dias a partir da data do empréstimo |
| Limite de empréstimos | Cada leitor pode ter no máximo 3 empréstimos ativos (sem devolução) |
| Prazo reduzido | Se a última devolução do leitor teve de 1 a 7 dias de atraso, o próximo empréstimo tem prazo de 4 dias |
| Cálculo de atraso | Diferença em dias, arredondada para cima, entre a data prevista e a devolução. Devolução no prazo gera atraso 0 |
| Bloqueio | Se um empréstimo aberto passar de 7 dias úteis (segunda a sexta) após o prazo, o leitor fica com `bloqueado: true` |
| Leitor bloqueado | Não pode fazer novos empréstimos (resposta 403) |

A verificação de bloqueio roda sempre que um novo empréstimo é solicitado.

## Estrutura do projeto

```
backend/
├── .env.example
├── docker-compose.yml
├── package.json
└── src/
    ├── server.js                      # Configuração do Express e inicialização
    ├── config/
    │   └── banco.js                   # Conexão com o MongoDB
    ├── routes/                        # Mapeamento das URLs
    │   ├── livrosRoutes.js
    │   ├── leitoresRoutes.js
    │   └── emprestimosRoutes.js
    ├── controllers/                   # Recebe a requisição e devolve a resposta
    │   ├── livrosController.js
    │   ├── leitoresController.js
    │   └── emprestimosController.js
    ├── services/                      # Regras de negócio
    │   ├── livrosService.js
    │   ├── leitoresService.js
    │   └── emprestimosService.js
    ├── models/                        # Acesso às coleções do MongoDB
    │   ├── livroModel.js
    │   ├── leitorModel.js
    │   └── emprestimoModel.js
    └── utils/
        ├── erroAplicacao.js           # Erro com status HTTP
        └── formatarDocumento.js       # Converte _id em id
```

## Limitações conhecidas

- Não há validação de entrada: campos ausentes ou com tipo errado não geram erro.
- O mesmo livro pode ser emprestado a mais de um leitor ao mesmo tempo.
- Não existe rota para desbloquear um leitor.
- Não existe rota para excluir empréstimos.
- Ao excluir um leitor, seus empréstimos continuam no banco com um `leitorId` que não existe mais.
- Não há testes automatizados atualizados para a versão com MongoDB.

## Próximos passos

- Validar os campos de entrada.
- Impedir empréstimo de livro já emprestado.
- Criar rota para desbloquear leitor.
- Reescrever os testes automatizados para o novo padrão.
