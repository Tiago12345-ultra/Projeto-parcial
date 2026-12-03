const emprestimosService = require("../services/emprestimosService");

async function listarEmprestimos(req, res) {
  const emprestimos = await emprestimosService.listarEmprestimos();

  res.json({
    data: emprestimos,
    meta: { total: emprestimos.length }
  });
}

async function listarHistoricoLeitor(req, res) {
  const historico = await emprestimosService.listarHistoricoLeitor(
    req.params.id
  );

  res.json({
    data: historico,
    meta: { total: historico.length }
  });
}

async function cadastrarEmprestimo(req, res) {
  const { leitorId, livroId } = req.body ?? {};

  const emprestimo = await emprestimosService.cadastrarEmprestimo({
    leitorId,
    livroId
  });

  res.status(201).json({ data: emprestimo });
}

async function devolverEmprestimo(req, res) {
  const emprestimo = await emprestimosService.devolverEmprestimo(
    req.params.id,
    req.body?.dataDevolucao
  );

  res.json({ data: emprestimo });
}

module.exports = {
  listarEmprestimos,
  listarHistoricoLeitor,
  cadastrarEmprestimo,
  devolverEmprestimo
};