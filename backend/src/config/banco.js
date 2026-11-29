// Conexão com o MongoDB.
// MongoClient mantém um pool de conexões, então é criado UMA vez na inicialização
// e reutilizado por todas as requisições.
const { MongoClient } = require("mongodb");

let client = null;
let db = null;

async function conectar() {
  if (db) return db;

  const uri = process.env.MONGODB_URI;
  const nomeDoBanco = process.env.MONGODB_DB_NAME;

  if (!uri || !nomeDoBanco) {
    throw new Error("Defina MONGODB_URI e MONGODB_DB_NAME no arquivo .env.");
  }

  client = new MongoClient(uri);
  await client.connect();
  db = client.db(nomeDoBanco);
  return db;
}

// Usado pelos models para acessar as coleções.
function obterBanco() {
  if (!db) {
    throw new Error("Banco não conectado. Chame conectar() antes.");
  }
  return db;
}

async function desconectar() {
  if (client) await client.close();
  client = null;
  db = null;
}

module.exports = { conectar, obterBanco, desconectar };