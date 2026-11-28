const mongoose = require("mongoose");
const Livro = require("../models/Livro");

async function listarLivros(req, res) {
  try {
    const livros = await Livro.find();
    res.json(livros);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao listar livros" });
  }
}

async function buscarLivro(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ mensagem: "ID de livro inválido" });
    }

    const livro = await Livro.findById(id);
    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(livro);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao buscar livro" });
  }
}

async function cadastrarLivro(req, res) {
  try {
    const { titulo, autor, ano, genero } = req.body || {};

    if (!titulo || !autor) {
      return res.status(400).json({
        mensagem: "Título e autor são obrigatórios"
      });
    }

    const livro = await Livro.create({ titulo, autor, ano, genero });
    res.status(201).json(livro);
  } catch (erro) {
    if (erro.code === 11000) {
      return res.status(409).json({ mensagem: "Livro duplicado" });
    }
    if (erro.name === "ValidationError") {
      return res.status(400).json({ mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao cadastrar livro" });
  }
}

async function editarLivro(req, res) {
  try {
    const { id } = req.params;
    const { titulo, autor, ano, genero } = req.body || {};

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ mensagem: "ID de livro inválido" });
    }

    if (!titulo || !autor) {
      return res.status(400).json({
        mensagem: "Título e autor são obrigatórios"
      });
    }

    const livro = await Livro.findByIdAndUpdate(
      id,
      { titulo, autor, ano, genero },
      { returnDocument: "after", runValidators: true }
    );
    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(livro);
  } catch (erro) {
    console.error(erro);
    if (erro.name === "ValidationError") {
      return res.status(400).json({ mensagem: erro.message });
    }
    res.status(500).json({ mensagem: "Erro ao editar livro" });
  }
}

async function excluirLivro(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ mensagem: "ID de livro inválido" });
    }

    const livro = await Livro.findByIdAndDelete(id);
    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json({ mensagem: "Livro excluído com sucesso" });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao excluir livro" });
  }
}
async function atualizarParcialLivro(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ mensagem: "ID de livro inválido" });
    }

    const camposPermitidos = ["titulo", "autor", "ano", "genero"];
    const dados = {};

    for (const campo of camposPermitidos) {
      if (req.body && req.body[campo] !== undefined) {
        dados[campo] = req.body[campo];
      }
    }

    if (Object.keys(dados).length === 0) {
      return res.status(400).json({ mensagem: "Informe ao menos um campo para atualizar" });
    }

    const livro = await Livro.findByIdAndUpdate(
      id,
      { $set: dados },
      { returnDocument: "after", runValidators: true }
    );

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(livro);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao atualizar livro" });
  }
}
module.exports = {
  listarLivros,
  buscarLivro,
  cadastrarLivro,
  editarLivro,
  atualizarParcialLivro,
  excluirLivro
};