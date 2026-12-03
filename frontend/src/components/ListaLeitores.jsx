
function ListaLeitores({ leitores, carregando, erro, onEditar, onExcluir }) {
  if (carregando) {
    return <p>Carregando leitores...</p>;
  }

  if (erro) {
    return (
      <p role="alert" className="mensagem-erro">
        Não foi possível carregar os leitores: {erro}
      </p>
    );
  }

  if (leitores.length === 0) {
    return <p>Nenhum leitor cadastrado.</p>;
  }

  return (
    <ul className="lista-simples" aria-label="Leitores cadastrados">
      {leitores.map((leitor) => (
        <li key={leitor.id} className="item-leitor">
          <div>
            <strong>{leitor.nome}</strong>
            <br />
            <span className="texto-secundario">{leitor.email}</span>
            <br />
            <span
              className={
                leitor.bloqueado
                  ? 'situacao situacao-bloqueado'
                  : 'situacao situacao-ativo'
              }
            >
              {leitor.bloqueado ? 'Bloqueado' : 'Em dia'}
            </span>
          </div>

          <div className="acoes-leitor">
            <button
              type="button"
              onClick={() => onEditar(leitor)}
              aria-label={`Editar leitor ${leitor.nome}`}
            >
              Editar
            </button>

            <button
              type="button"
              className="botao-excluir"
              onClick={() => onExcluir(leitor.id)}
              aria-label={`Excluir leitor ${leitor.nome}`}
            >
              Excluir
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaLeitores;
