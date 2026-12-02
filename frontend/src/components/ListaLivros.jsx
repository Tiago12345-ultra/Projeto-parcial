import CartaoLivro from './CartaoLivro';

function ListaLivros({ livros, carregando, erro, mensagemVazia, onEditar, onExcluir }) {
  if (carregando) {
    return <p>Carregando livros...</p>;
  }

  if (erro) {
    return (
      <p role="alert" className="mensagem-erro">
        Não foi possível carregar os livros: {erro}
      </p>
    );
  }

  if (livros.length === 0) {
    return <p>{mensagemVazia}</p>;
  }

  return (
    <ul className="lista-cartoes" aria-label="Livros cadastrados">
      {livros.map((livro) => (
        <li key={livro.id}>
          <CartaoLivro livro={livro} onEditar={onEditar} onExcluir={onExcluir} />
        </li>
      ))}
    </ul>
  );
}

export default ListaLivros;
