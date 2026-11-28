const mongoose = require("mongoose");

const leitorSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  }
}, { id: false });

leitorSchema.statics.inserir = function(dados) {
  return this.create(dados);
};

leitorSchema.statics.buscarTodas = function() {
  return this.find();
};

leitorSchema.statics.buscarPorId = function(id) {
  return this.findById(id);
};

leitorSchema.statics.atualizar = function(id, dados) {
  return this.findByIdAndUpdate(
    id,
    { $set: dados },
    { returnDocument: "after", runValidators: true }
  );
};

leitorSchema.statics.remover = function(id) {
  return this.findByIdAndDelete(id);
};

module.exports = mongoose.model("Leitor", leitorSchema);