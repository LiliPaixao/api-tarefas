# API de Gestão de Tarefas

Projeto desenvolvido para praticar desenvolvimento backend com JavaScript, Node.js e Express.

## Tecnologias

- **Node.js** — ambiente de execução JavaScript
- **Express** — framework web minimalista
- **JavaScript ES6+** — linguagem principal

## Como rodar localmente

### Pré-requisitos
- Node.js v18 ou superior instalado

### Instalação

```bash
git clone https://github.com/SEU_USUARIO/api-tarefas.git
cd api-tarefas
npm install
npm run dev
```

A API estará disponível em `http://localhost:3000`

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /tarefas | Lista todas as tarefas |
| GET | /tarefas/:id | Busca uma tarefa por ID |
| POST | /tarefas | Cria uma nova tarefa |
| PATCH | /tarefas/:id/concluir | Marca tarefa como concluída |
| DELETE | /tarefas/:id | Remove uma tarefa |

## Exemplo de uso

**Criar uma tarefa:**
```bash
curl -X POST http://localhost:3000/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Estudar BPM", "prioridade": "alta"}'
```

**Listar tarefas pendentes:**
```bash
curl http://localhost:3000/tarefas?status=pendente
```

## O que aprendi

- Como estruturar uma API REST com Express
- Verbos HTTP e quando usar cada um (GET, POST, PATCH, DELETE)
- Organização de projeto em módulos (routes, data)
- Versionamento com Git seguindo Conventional Commits