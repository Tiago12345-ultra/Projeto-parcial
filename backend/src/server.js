require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { conectar } = require("./config/banco");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://orange-funicular-4qvqg5x5vr7vfj44j-5173.app.github.dev"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

const livrosRoutes = require("./routes/livrosRoutes");
const leitoresRoutes = require("./routes/leitoresRoutes");
const emprestimosRoutes = require("./routes/emprestimosRoutes");

app.use("/api/v1/livros", livrosRoutes);
app.use("/api/v1/leitores", leitoresRoutes);
app.use("/api/v1/emprestimos", emprestimosRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API da Biblioteca funcionando!"
  });
});

app.use((req, res) => {
  res.status(404).json({
    type: "NOT_FOUND",
    message: "Rota não encontrada"
  });
});

app.use((err, req, res, next) => {
  const status = err.status || (
    err instanceof SyntaxError && err.status === 400 ? 400 : 500
  );

  if (status === 500) {
    console.error(err);
  }

  const tipos = {
    400: "VALIDATION_ERROR",
    403: "FORBIDDEN",
    404: "NOT_FOUND",
    500: "INTERNAL_SERVER_ERROR",
  };

  res.status(status).json({
    type: err.type || tipos[status] || "ERROR",
    message: status === 500
      ? "Erro interno do servidor"
      : err.message,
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