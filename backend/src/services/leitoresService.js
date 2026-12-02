const leitoresModel = require("../models/leitorModel");
const { formatar, formatarLista } = require("../utils/formatarDocumento");
const { ErroAplicacao } = require("../utils/erroAplicacao");

async function listarLeitores() {
  return formatarLista(await leitoresModel.buscarTodas());
}

async function buscarLeitor(id) {
  return formatar(await leitoresModel.buscarPorId(id));
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validação do cadastro (POST): nome e e-mail são obrigatórios.
async function cadastrarLeitor({ nome, email } = {}) {
  const nomeValido = typeof nome === "string" && nome.trim() !== "";
  const emailValido = typeof email === "string" && EMAIL_REGEX.test(email.trim());

  if (!nomeValido || !emailValido) {
    throw new ErroAplicacao("Nome e e-mail válido são obrigatórios", 400);
  }

  return formatar(
    await leitoresModel.inserir({
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      bloqueado: false,
    })
  );
}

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