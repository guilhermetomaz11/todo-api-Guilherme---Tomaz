const { db } = require("../config/db");

function validarCategoria(dados) {
  if (!dados || !dados.nome || dados.nome.trim() === "") {
    return "O nome da categoria e obrigatorio";
  }
  return null;
}

async function listarCategorias() {
  const [linhas] = await db.query("SELECT * FROM categorias");
  return linhas;
}

async function buscarCategoriaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
  return linhas[0];
}

async function criarCategoria(dados) {
  const [resultado] = await db.query(
    "INSERT INTO categorias (nome) VALUES (?)",
    [dados.nome]
  );
  return await buscarCategoriaPorId(resultado.insertId);
}

async function deletarCategoria(id) {
  // Verifica se existem tarefas ligadas a esta categoria
  const [tarefas] = await db.query(
    "SELECT id FROM tarefas WHERE categoria_id = ?",
    [id]
  );
  if (tarefas.length > 0) {
    return "CONFLITO";
  }

  const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarCategoria,
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  deletarCategoria,
};