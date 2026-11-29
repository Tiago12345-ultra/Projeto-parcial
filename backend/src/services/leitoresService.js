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

module.exports = { listarLeitores, buscarLeitor, cadastrarLeitor };