const { ObjectId } = require("mongodb");
const { obterBanco } = require("../config/banco");

const colecao = () => obterBanco().collection("emprestimos");

async function inserir(dados) {
  const resultado = await colecao().insertOne(dados);
  return { _id: resultado.insertedId, ...dados };
}

async function buscarTodas(filtro = {}) {
  return colecao().find(filtro).toArray();
}

async function buscarPorId(id) {
  if (!ObjectId.isValid(id)) return null;
  return colecao().findOne({ _id: new ObjectId(id) });
}

async function atualizar(id, dados) {
  if (!ObjectId.isValid(id)) return null;
  return colecao().findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: dados },
    { returnDocument: "after" }
  );
}

async function remover(id) {
  if (!ObjectId.isValid(id)) return false;
  const resultado = await colecao().deleteOne({ _id: new ObjectId(id) });
  return resultado.deletedCount === 1;
}

module.exports = { inserir, buscarTodas, buscarPorId, atualizar, remover };