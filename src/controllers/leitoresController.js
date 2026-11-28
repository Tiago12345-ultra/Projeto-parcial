const mongoose = require("mongoose");
const Leitor = require("../models/Leitor");

async function listarLeitores(req, res) {
  try {
    const leitores = await Leitor.find();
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

    const leitor = await Leitor.create({ nome, email });
    res.status(201).json(leitor);
  } catch (erro) {
    console.error(erro);
    if (erro.code === 11000) {
      return res.status(409).json({ mensagem: "Este email já está cadastrado" });
    }
    if (erro.name === "ValidationError") {
      return res.status(400).json({ mensagem: erro.message });
    }
    res.status(500).json({ mensagem: "Erro ao cadastrar leitor" });
  }
}

async function buscarLeitor(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ mensagem: "ID de leitor inválido" });
    }

    const leitor = await Leitor.findById(id);
    if (!leitor) {
      return res.status(404).json({
        mensagem: "Leitor não encontrado"
      });
    }

    res.json(leitor);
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