const leitoresModel = require("../models/leitorModel");
const { formatar, formatarLista } = require("../utils/formatarDocumento");

async function listarLeitores() {
  return formatarLista(await leitoresModel.buscarTodas());
}

async function buscarLeitor(id) {
  return formatar(await leitoresModel.buscarPorId(id));
}

async function cadastrarLeitor({ nome, email }) {
  return formatar(await leitoresModel.inserir({ nome, email, bloqueado: false }));
}

// Atualização parcial. "bloqueado" não é editável por aqui: o bloqueio
// é controlado pelas regras de empréstimo.
async function editarLeitor(id, dados = {}) {
  const campos = {};

  if (dados.nome !== undefined) campos.nome = dados.nome;
  if (dados.email !== undefined) campos.email = dados.email;

  if (Object.keys(campos).length === 0) {
    return buscarLeitor(id);
  }

  return formatar(await leitoresModel.atualizar(id, campos));
}

async function excluirLeitor(id) {
  return leitoresModel.remover(id);
}

module.exports = {
  listarLeitores,
  buscarLeitor,
  cadastrarLeitor,
  editarLeitor,
  excluirLeitor
};