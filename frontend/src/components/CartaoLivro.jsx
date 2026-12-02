function CartaoLivro({ livro, onEditar, onExcluir }) {
  return (
    <article className="cartao">
      <h3 className="cartao-titulo">{livro.titulo}</h3>
      <p>
        <span className="cartao-rotulo">Autor:</span> {livro.autor}
      </p>
      <p>
        <span className="cartao-rotulo">Ano:</span> {livro.ano}
      </p>
      {livro.genero && (
        <p>
          <span className="cartao-rotulo">Gênero:</span> {livro.genero}
        </p>
      )}

      <div className="cartao-acoes">
        <button type="button" onClick={() => onEditar(livro)}>
          Editar
        </button>
        <button type="button" className="botao-perigo" onClick={() => onExcluir(livro.id)}>
          Excluir
        </button>
      </div>
    </article>
  );
}

export default CartaoLivro;
