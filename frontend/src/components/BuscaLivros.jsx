function BuscaLivros({ valor, onChange }) {
  return (
    <input
      type="text"
      className="busca"
      aria-label="Pesquisar livros"
      placeholder="Pesquisar por título ou autor"
      value={valor}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default BuscaLivros;
