function formatar(documento) {
  if (!documento) return null;
  const { _id, ...dados } = documento;
  return { id: _id.toString(), ...dados };
}

function formatarLista(documentos) {
  return documentos.map(formatar);
}

module.exports = { formatar, formatarLista };