const emprestimosService = require("../services/emprestimosService");

async function listarEmprestimos(req, res) {
  res.json(await emprestimosService.listarEmprestimos());
}

async function listarHistoricoLeitor(req, res) {
  res.json(await emprestimosService.listarHistoricoLeitor(req.params.id));
}

async function cadastrarEmprestimo(req, res) {
  const { leitorId, livroId } = req.body ?? {};
  const emprestimo = await emprestimosService.cadastrarEmprestimo({ leitorId, livroId });
  res.status(201).json(emprestimo);
}

async function devolverEmprestimo(req, res) {
  const emprestimo = await emprestimosService.devolverEmprestimo(
    req.params.id,
    req.body?.dataDevolucao
  );
  res.json(emprestimo);
}

module.exports = {
  listarEmprestimos,
  listarHistoricoLeitor,
  cadastrarEmprestimo,
  devolverEmprestimo
};