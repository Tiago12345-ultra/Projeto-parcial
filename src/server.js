const express = require("express");
const conectarBanco = require("./config/database");

const app = express();

app.use(express.json());

const livrosRoutes = require("./routes/livrosRoutes");
const leitoresRoutes = require("./routes/leitoresRoutes");

app.use("/livros", livrosRoutes);
app.use("/leitores", leitoresRoutes);

app.get("/", (req, res) => {
  res.json({ mensagem: "API da Biblioteca funcionando!" });
});

async function iniciarServidor() {
  await conectarBanco();

  app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
  });
}

iniciarServidor();