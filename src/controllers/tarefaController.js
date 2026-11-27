// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const tarefaService = require("../services/tarefaService");

// As funcoes do controller entram aqui.
async function listar(req, res) {
  try {
    const tarefas = await tarefaService.listarTarefas(req.query);
    res.status(200).json(tarefas);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar tarefas" });
  }
}

async function buscarPorId(req, res) {
  try {
    const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
    if (!tarefa) {
      res.status(404).json({ erro: "Tarefa nao encontrada" });
      return;
    }
    res.status(200).json(tarefa);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar tarefa" });
  }
}

async function criar(req, res) {
  try {
    const erro = await tarefaService.validarTarefa(req.body, true);
    if (erro) {
      res.status(400).json({ erro: erro });
      return;
    }

    const novaTarefa = await tarefaService.criarTarefa(req.body);
    res.status(201).json(novaTarefa);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao criar tarefa" });
  }
}

async function atualizar(req, res) {
  try {
    const erro = await tarefaService.validarTarefa(req.body, true);
    if (erro) {
      res.status(400).json({ erro: erro });
      return;
    }

    const tarefaAtualizada = await tarefaService.atualizarTarefa(
      req.params.id,
      req.body
    );
    if (!tarefaAtualizada) {
      res.status(404).json({ erro: "Tarefa nao encontrada" });
      return;
    }
    res.status(200).json(tarefaAtualizada);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao atualizar tarefa" });
  }
}

async function atualizarParcial(req, res) {
  try {
    const erro = await tarefaService.validarTarefa(req.body, false);
    if (erro) {
      res.status(400).json({ erro: erro });
      return;
    }

    const tarefaAtualizada = await tarefaService.atualizarParcialTarefa(
      req.params.id,
      req.body
    );
    if (!tarefaAtualizada) {
      res.status(404).json({ erro: "Tarefa nao encontrada" });
      return;
    }
    res.status(200).json(tarefaAtualizada);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao atualizar tarefa parcialmente" });
  }
}

async function deletar(req, res) {
  try {
    const apagou = await tarefaService.deletarTarefa(req.params.id);
    if (!apagou) {
      res.status(404).json({ erro: "Tarefa nao encontrada" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ erro: "Erro ao deletar tarefa" });
  }
}

// Exporta as funcoes do controller
module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarParcial,
  deletar,
};