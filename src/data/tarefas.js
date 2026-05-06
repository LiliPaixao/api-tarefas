let tarefas = [
  {
    id: 1,
    titulo: "Configurar ambiente de desenvolvimento",
    descricao: "Instalar Node.js, VS Code e extensões necessárias",
    status: "concluida",
    prioridade: "alta",
    criadaEm: new Date("2026-05-01").toISOString()
  },
  {
    id: 2,
    titulo: "Estudar JavaScript ES6+",
    descricao: "Arrow functions, destructuring, spread, async/await",
    status: "em_andamento",
    prioridade: "alta",
    criadaEm: new Date("2026-05-02").toISOString()
  },
  {
    id: 3,
    titulo: "Criar projeto para o GitHub",
    descricao: "API de tarefas para demonstrar na entrevista técnica",
    status: "pendente",
    prioridade: "media",
    criadaEm: new Date("2026-05-03").toISOString()
  }
];

let proximoId = 4;

module.exports = { tarefas, getProximoId: () => proximoId++ };