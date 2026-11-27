// SERVICE: a logica de Tarefa e o SQL que vai para o banco.

const { db } = require("../config/db");

// Os unicos valores aceitos (use na validacao):
const PRIORIDADES = ["baixa", "media", "alta"];
const STATUS = ["a_fazer", "fazendo", "feita"];

// As funcoes do service entram aqui.
async function listarTarefas() {
  const [linhas] = await db.query("SELECT * FROM tarefas");
  return linhas;
}

async function buscarTarefaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM tarefas WHERE id = ?", [id]);
  return linhas[0];
}

// Exporta as funcoes do service
module.exports = {
  listarTarefas,
  buscarTarefaPorId,
};