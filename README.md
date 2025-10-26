# Backend - Gerenciador de Tarefas

API REST para gerenciamento de tarefas.

## 🚀 Como executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar servidor
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 📡 Rotas da API

### POST /tarefas
Criar nova tarefa
```json
{
  "titulo": "Minha tarefa",
  "descricao": "Descrição da tarefa",
  "prioridade": "alta",
  "concluida": false
}
```

### GET /tarefas
Listar todas as tarefas

### GET /tarefas/:id
Buscar tarefa por ID

### PUT /tarefas/:id
Atualizar tarefa

### DELETE /tarefas/:id
Deletar tarefa

## 🔧 Tecnologias

- Node.js
- Express
- CORS
