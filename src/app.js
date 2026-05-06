const express = require("express");
const tarefasRouter = require("./routes/tarefas");

const app = express();
const PORTA = 3000;

// Middlewares
app.use(express.json());

// Rota de saúde da API
app.get("/", (req, res) => {
  res.json({
    api: "Gestão de Tarefas",
    versao: "1.0.0",
    status: "online",
    rotas: {
      "GET /tarefas": "listar todas",
      "GET /tarefas/:id": "buscar uma",
      "POST /tarefas": "criar nova",
      "PATCH /tarefas/:id/concluir": "marcar como concluída",
      "DELETE /tarefas/:id": "remover"
    }
  });
});

// Rotas de tarefas
app.use("/tarefas", tarefasRouter);

// Middleware de rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada" });
});

app.listen(PORTA, () => {
  console.log(`✅ API rodando em http://localhost:${PORTA}`);
});