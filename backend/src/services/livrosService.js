const livrosModel = require("../models/livroModel");
const { formatar, formatarLista } = require("../utils/formatarDocumento");
const { ErroAplicacao } = require("../utils/erroAplicacao");

const CAMPOS_PERMITIDOS = ["titulo", "autor", "ano", "genero"];

function selecionarCampos(dados = {}) {
  const campos = {};

  for (const campo of CAMPOS_PERMITIDOS) {
    if (dados[campo] !== undefined) {
      campos[campo] = dados[campo];
    }
  }

  if (campos.ano !== undefined) {
    campos.ano = Number(campos.ano);
  }

  return campos;
}

async function listarLivros() {
  return formatarLista(await livrosModel.buscarTodas());
}

async function buscarLivro(id) {
  return formatar(await livrosModel.buscarPorId(id));
}

function textoPreenchido(valor) {
  return typeof valor === "string" && valor.trim() !== "";
}
function validarNovoLivro({ titulo, autor, ano }) {
  const anoValido = textoPreenchido(String(ano ?? "")) && Number.isInteger(Number(ano));

  if (!textoPreenchido(titulo) || !textoPreenchido(autor) || !anoValido) {
    throw new ErroAplicacao(
      "Título, autor e ano são obrigatórios, e o ano deve ser um número inteiro",
      400
    );
  }
}

async function cadastrarLivro(dados = {}) {
  validarNovoLivro(dados);
  return formatar(await livrosModel.inserir(selecionarCampos(dados)));
}

async function editarLivro(id, dados) {
  const campos = selecionarCampos(dados);

  if (Object.keys(campos).length === 0) {
    return buscarLivro(id);
  }

  return formatar(await livrosModel.atualizar(id, campos));
}

async function excluirLivro(id) {
  return livrosModel.remover(id);
}

module.exports = {
  listarLivros,
  buscarLivro,
  cadastrarLivro,
  editarLivro,
  excluirLivro
};