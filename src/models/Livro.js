const mongoose = require("mongoose");

const livroSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  autor: {
    type: String,
    required: true
  },
  ano: {
    type: Number,
    default: null
  },
  genero: {
    type: String,
    default: null
  }
});

module.exports = mongoose.model("Livro", livroSchema);
