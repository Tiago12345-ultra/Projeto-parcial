const db = require("../config/database");

async function listarLeitores(req, res) {
  try {
    const [leitores] = await db.query("SELECT * FROM leitores");
    res.json(leitores);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao listar leitores" });
  }
}

async function cadastrarLeitor(req, res) {
  try {
    const { nome, email } = req.body || {};

    if (!nome || !email) {
      return res.status(400).json({
        mensagem: "Nome e email são obrigatórios"
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO leitores (nome, email) VALUES (?, ?)",
      [nome, email]
    );

    res.status(201).json({
      id: resultado.insertId,
      nome,
      email
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao cadastrar leitor" });
  }
}

async function buscarLeitor(req, res) {
  try {
    const id = Number(req.params.id);

    const [leitores] = await db.query(
      "SELECT * FROM leitores WHERE id = ?",
      [id]
    );

    if (leitores.length === 0) {
      return res.status(404).json({
        mensagem: "Leitor não encontrado"
      });
    }

    res.json(leitores[0]);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao buscar leitor" });
  }
}

module.exports = {
  listarLeitores,
  cadastrarLeitor,
  buscarLeitor
};