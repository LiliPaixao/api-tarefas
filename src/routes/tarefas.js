const express = require("express");
const router = express.Router();
const { tarefas, getProximoId } = require("../data/tarefas");

// GET /tarefas — listar todas (com filtro opcional por status)
router.get("/", (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtradas = tarefas.filter(t => t.status === status);
    return res.json({
      total: filtradas.length,
      tarefas: filtradas
    });
  }

  res.json({
    total: tarefas.length,
    tarefas
  });
});

// GET /tarefas/:id — buscar uma tarefa
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  res.json(tarefa);
});

// POST /tarefas — criar nova tarefa
router.post("/", (req, res) => {
  const { titulo, descricao, prioridade } = req.body;

  if (!titulo) {
    return res.status(400).json({ erro: "O campo 'titulo' é obrigatório" });
  }

  const nova = {
    id: getProximoId(),
    titulo,
    descricao: descricao || "",
    status: "pendente",
    prioridade: prioridade || "media",
    criadaEm: new Date().toISOString()
  };

  tarefas.push(nova);
  res.status(201).json(nova);
});

// PATCH /tarefas/:id/concluir — marcar como concluída
router.patch("/:id/concluir", (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  if (tarefa.status === "concluida") {
    return res.status(400).json({ erro: "Tarefa já está concluída" });
  }

  tarefa.status = "concluida";
  tarefa.concluidaEm = new Date().toISOString();

  res.json(tarefa);
});

// DELETE /tarefas/:id — remover tarefa
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = tarefas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas.splice(indice, 1);
  res.status(204).send();
});

module.exports = router;