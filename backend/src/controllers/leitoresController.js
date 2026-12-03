const leitoresService = require("../services/leitoresService");

async function listarLeitores(req, res) {
  const leitores = await leitoresService.listarLeitores();

  res.json({
    data: leitores,
    meta: { total: leitores.length }
  });
}

async function cadastrarLeitor(req, res) {
  const leitor = await leitoresService.cadastrarLeitor(req.body ?? {});
  res.status(201).json({ data: leitor });
}

async function buscarLeitor(req, res) {
  const leitor = await leitoresService.buscarLeitor(req.params.id);

  if (!leitor) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Leitor não encontrado"
    });
  }

  res.json({ data: leitor });
}

async function editarLeitor(req, res) {
  const leitor = await leitoresService.editarLeitor(
    req.params.id,
    req.body ?? {}
  );

  if (!leitor) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Leitor não encontrado"
    });
  }

  res.json({ data: leitor });
}

async function excluirLeitor(req, res) {
  const removido = await leitoresService.excluirLeitor(req.params.id);

  if (!removido) {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Leitor não encontrado"
    });
  }

  res.json({
    data: { message: "Leitor excluído com sucesso" }
  });
}

module.exports = {
  listarLeitores,
  cadastrarLeitor,
  buscarLeitor,
  editarLeitor,
  excluirLeitor
};