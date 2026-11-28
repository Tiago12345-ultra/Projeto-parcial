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
}, { id: false });

livroSchema.statics.inserir = function(dados) {
  return this.create(dados);
};

livroSchema.statics.buscarTodas = function() {
  return this.find();
};

livroSchema.statics.buscarPorId = function(id) {
  return this.findById(id);
};

livroSchema.statics.atualizar = function(id, dados) {
  return this.findByIdAndUpdate(
    id,
    { $set: dados },
    { returnDocument: "after", runValidators: true }
  );
};

livroSchema.statics.remover = function(id) {
  return this.findByIdAndDelete(id);
};

module.exports = mongoose.model("Livro", livroSchema);