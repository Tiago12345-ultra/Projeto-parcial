
const express = require("express");
const router = express.Router();

const {
  listarLeitores,
  cadastrarLeitor,
  buscarLeitor,
  editarLeitor,
  excluirLeitor
} = require("../controllers/leitoresController");

router.get("/", listarLeitores);
router.post("/", cadastrarLeitor);
router.get("/:id", buscarLeitor);
router.put("/:id", editarLeitor);
router.delete("/:id", excluirLeitor);

module.exports = router;
