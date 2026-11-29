require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { conectar } = require("./config/banco");

const app = express();

app.use(cors());
app.use(express.json());

const livrosRoutes = require("./routes/livrosRoutes");
const leitoresRoutes = require("./routes/leitoresRoutes");
const emprestimosRoutes = require("./routes/emprestimosRoutes");

app.use("/livros", livrosRoutes);
app.use("/leitores", leitoresRoutes);
app.use("/emprestimos", emprestimosRoutes);

app.get("/", (req, res) => {
  res.json({ mensagem: "API da Biblioteca funcionando!" });
});

// Tratamento centralizado de erros. Services lançam ErroAplicacao com status.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.status || 500;

  if (status === 500) console.error(err);

  res.status(status).json({
    mensagem: status === 500 ? "Erro interno do servidor" : err.message
  });
});

const PORT = process.env.PORT || 3000;

async function iniciar() {
  try {
    await conectar();
    console.log("MongoDB conectado");
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (erro) {
    console.error("Falha ao iniciar:", erro.message);
    process.exit(1);
  }
}

iniciar();