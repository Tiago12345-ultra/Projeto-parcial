const livrosService = require("../services/livrosService");

async function listarLivros(req, res) {
  res.json(await livrosService.listarLivros());
}

async function buscarLivro(req, res) {
  const livro = await livrosService.buscarLivro(req.params.id);
  if (!livro) return res.status(404).json({ mensagem: "Livro não encontrado" });
  res.json(livro);
}

async function cadastrarLivro(req, res) {
  const livro = await livrosService.cadastrarLivro(req.body ?? {});
  res.status(201).json(livro);
}

async function editarLivro(req, res) {
  const livro = await livrosService.editarLivro(req.params.id, req.body ?? {});
  if (!livro) return res.status(404).json({ mensagem: "Livro não encontrado" });
  res.json(livro);
}

async function excluirLivro(req, res) {
  const removido = await livrosService.excluirLivro(req.params.id);
  if (!removido) return res.status(404).json({ mensagem: "Livro não encontrado" });
  res.json({ mensagem: "Livro excluído com sucesso" });
}

module.exports = {
  listarLivros,
  cadastrarLivro,
  buscarLivro,
  editarLivro,
  excluirLivro
};