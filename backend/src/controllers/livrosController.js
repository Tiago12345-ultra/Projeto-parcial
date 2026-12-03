const livrosService = require("../services/livrosService");

async function listarLivros(req, res) {
  const livros = await livrosService.listarLivros();

  res.json({
    data: livros,
    meta: {
      total: livros.length
    }
  });
}

async function buscarLivro(req, res) {
  const livro = await livrosService.buscarLivro(req.params.id);

  if (!livro) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Livro não encontrado"
    });
  }

  res.json({ data: livro });
}

async function cadastrarLivro(req, res) {
  const livro = await livrosService.cadastrarLivro(req.body ?? {});
  res.status(201).json({ data: livro });
}

async function editarLivro(req, res) {
  const livro = await livrosService.editarLivro(
    req.params.id,
    req.body ?? {}
  );

  if (!livro) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Livro não encontrado"
    });
  }

  res.json({ data: livro });
}

async function excluirLivro(req, res) {
  const removido = await livrosService.excluirLivro(req.params.id);

  if (!removido) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Livro não encontrado"
    });
  }

  res.json({
    data: {
      message: "Livro excluído com sucesso"
    }
  });
}

module.exports = {
  listarLivros,
  cadastrarLivro,
  buscarLivro,
  editarLivro,
  excluirLivro
};