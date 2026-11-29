const livrosModel = require("../models/livroModel");
const { formatar, formatarLista } = require("../utils/formatarDocumento");

async function listarLivros() {
  return formatarLista(await livrosModel.buscarTodas());
}

async function buscarLivro(id) {
  return formatar(await livrosModel.buscarPorId(id));
}

async function cadastrarLivro({ titulo, autor }) {
  return formatar(await livrosModel.inserir({ titulo, autor }));
}

async function editarLivro(id, { titulo, autor }) {
  return formatar(await livrosModel.atualizar(id, { titulo, autor }));
}

async function excluirLivro(id) {
  return livrosModel.remover(id);
}

module.exports = { listarLivros, buscarLivro, cadastrarLivro, editarLivro, excluirLivro };