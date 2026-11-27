// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const categoriaService = require("../services/categoriaService");

async function listar(req, res) {
  try {
    const categorias = await categoriaService.listarCategorias();
    res.status(200).json(categorias);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar categorias" });
  }
}

async function buscarPorId(req, res) {
  try {
    const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
    if (!categoria) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(200).json(categoria);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar categoria" });
  }
}

async function criar(req, res) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      res.status(400).json({ erro: erro });
      return;
    }

    const novaCategoria = await categoriaService.criarCategoria(req.body);
    res.status(201).json(novaCategoria);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao criar categoria" });
  }
}

async function atualizar(req, res) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      res.status(400).json({ erro: erro });
      return;
    }

    const categoriaAtualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!categoriaAtualizada) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(200).json(categoriaAtualizada);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao atualizar categoria" });
  }
}

async function deletar(req, res) {
  try {
    const resultado = await categoriaService.deletarCategoria(req.params.id);
    if (resultado === "CONFLITO") {
      res.status(409).json({ erro: "Categoria possui tarefas associadas" });
      return;
    }
    if (!resultado) {
      res.status(404).json({ erro: "Categoria nao encontrada" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ erro: "Erro ao deletar categoria" });
  }
}

// Exporta as funcoes do controller
module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};