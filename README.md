# Gerenciador de Tarefas 🚀

> Uma aplicação full stack simples, organizada e direta para praticar integração entre frontend e backend.

Projeto acadêmico dividido em duas partes:

- 🔧 `api-tarefas`: backend em Node.js com Express, responsável por receber e retornar as tarefas.
- 🎨 `gerenciador-tarefas`: frontend em React com Vite, responsável pela interface do usuário.

## ✨ Objetivo do trabalho

Desenvolver uma aplicação simples de gerenciamento de tarefas com uma interface para cadastrar, listar e marcar tarefas como concluídas, consumindo uma API separada em Node.js.

## 🧰 Tecnologias utilizadas

### Backend

- ⚡ Node.js
- 🚦 Express
- 🌐 Cors
- 🧩 Consign
- 🔄 Nodemon

### Frontend

- ⚛️ React
- ⚡ Vite
- 🎯 Tailwind CSS
- 🛠️ PostCSS
- ✨ ESLint

## 🔁 Fluxo da aplicação

1. O frontend carrega as tarefas chamando a rota `GET /tasks`.
2. Ao cadastrar uma tarefa, o frontend envia um JSON com a chave `task` para `POST /tasks`.
3. Ao marcar uma tarefa como concluída, o frontend envia a atualização para `PATCH /tasks/:id`.
4. A API mantém os dados em memória durante a execução do servidor.

## ⚙️ Como rodar o projeto

### 0. Clonar o repositório

Primeiro, faça o clone do projeto para sua máquina:

```bash
git clone https://github.com/Ca22io/CassioZanonBindaco-ACQA
cd CassioZanonBindaco-ACQA
```

### 1. Abrir dois terminais na raiz

⚠️ ***Abra dois terminais dentro da pasta raiz do repositório. Em um deles você vai iniciar a API e, no outro, o frontend.***

### 2. Backend

No primeiro terminal, entre na pasta da API e instale as dependências:

```bash
cd api-tarefas
npm install
```

Depois inicie o servidor:

```bash
npm run dev
```

O backend roda na porta `3001`.

### 3. Frontend

No segundo terminal, entre na pasta do frontend e instale as dependências:

```bash
cd gerenciador-tarefas
npm install
```

Depois inicie a aplicação:

```bash
npm run dev
```

O Vite normalmente abre a aplicação em `http://localhost:5173`.

## 🔌 Rotas da API

O backend expõe as seguintes rotas:

- 📥 `GET /tasks`: lista todas as tarefas cadastradas.
- ➕ `POST /tasks`: cria uma nova tarefa recebendo um JSON no formato `{ "task": "conteúdo do nome" }`.
- ✅ `PATCH /tasks/:id`: marca uma tarefa como concluída.

Exemplo de corpo esperado no cadastro:

```json
{
    "task": "Estudar para a prova"
}
```

## 🗂️ Estrutura dos projetos

### Backend: `api-tarefas`

```text
api-tarefas/
├── index.js
├── package.json
├── api/
│   ├── controllers/
│   │   └── tasks.js
│   └── routes/
│       └── routes.js
├── config/
│   ├── default.json
│   └── express.js
└── data/
```

### Frontend: `gerenciador-tarefas`

```text
gerenciador-tarefas/
├── index.html
├── package.json
├── eslint.config.js
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── AdicionarTarefa.jsx
    │   ├── Filtro.jsx
    │   ├── ListaDeTarefas.jsx
    │   └── Tarefa.jsx
    └── context/
        └── TarefasContext.jsx
```

## 📝 Observações

- O frontend consome a API em `http://localhost:3001/tasks`.
- Se o backend não estiver rodando, as tarefas não serão carregadas nem salvas.
- É necessário instalar as dependências em cada projeto antes de executar os comandos `dev`.
