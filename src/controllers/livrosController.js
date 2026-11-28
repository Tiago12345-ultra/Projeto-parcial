const db = require("../config/database");

async function listarLivros(req, res) {
  try {
    const [livros] = await db.query("SELECT * FROM livros");
    res.json(livros);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao listar livros" });
  }
}

async function buscarLivro(req, res) {
  try {
    const id = Number(req.params.id);

    const [livros] = await db.query(
      "SELECT * FROM livros WHERE id = ?",
      [id]
    );

    if (livros.length === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json(livros[0]);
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

    const [resultado] = await db.query(
      "INSERT INTO livros (titulo, autor, ano, genero) VALUES (?, ?, ?, ?)",
      [titulo, autor, ano || null, genero || null]
    );

    res.status(201).json({
      id: resultado.insertId,
      titulo,
      autor,
      ano: ano || null,
      genero: genero || null
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao cadastrar livro" });
  }
}

async function editarLivro(req, res) {
  try {
    const id = Number(req.params.id);
    const { titulo, autor, ano, genero } = req.body || {};

    if (!titulo || !autor) {
      return res.status(400).json({
        mensagem: "Título e autor são obrigatórios"
      });
    }

    const [livros] = await db.query(
      "SELECT * FROM livros WHERE id = ?",
      [id]
    );

    if (livros.length === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    await db.query(
      "UPDATE livros SET titulo = ?, autor = ?, ano = ?, genero = ? WHERE id = ?",
      [titulo, autor, ano || null, genero || null, id]
    );

    res.json({
      id,
      titulo,
      autor,
      ano: ano || null,
      genero: genero || null
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao editar livro" });
  }
}

async function excluirLivro(req, res) {
  try {
    const id = Number(req.params.id);

    const [resultado] = await db.query(
      "DELETE FROM livros WHERE id = ?",
      [id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    res.json({ mensagem: "Livro excluído com sucesso" });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ mensagem: "Erro ao excluir livro" });
  }
}

module.exports = {
  listarLivros,
  buscarLivro,
  cadastrarLivro,
  editarLivro,
  excluirLivro
};