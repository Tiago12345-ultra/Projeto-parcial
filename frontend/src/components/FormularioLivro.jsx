import { useState } from 'react';
import { normalizarLivro, validarLivro } from '../utils/livros';

function valoresIniciais(livro) {
  return normalizarLivro(livro ?? {});
}

function FormularioLivro({
  livroEditando,
  salvando = false,
  erroApi = '',
  onSalvar,
  onCancelar
}) {
  const [livro, setLivro] = useState(() => valoresIniciais(livroEditando));
  const [erroValidacao, setErroValidacao] = useState('');

  function atualizarCampo(event) {
    const { name, value } = event.target;
    setLivro((atual) => ({ ...atual, [name]: value }));
  }

  function enviarFormulario(event) {
    event.preventDefault();

    const dados = normalizarLivro(livro);
    try {
      validarLivro(dados);
    } catch (error) {
      setErroValidacao(error.message);
      return;
    }

    setErroValidacao('');
    onSalvar(dados);
  }

  const mensagemErro = erroValidacao || erroApi;

  return (
    <form onSubmit={enviarFormulario}>
      <div>
        <label htmlFor="tituloLivro">Título</label>
        <input
          id="tituloLivro"
          name="titulo"
          value={livro.titulo}
          onChange={atualizarCampo}
        />
      </div>
      <div>
        <label htmlFor="autorLivro">Autor</label>
        <input
          id="autorLivro"
          name="autor"
          value={livro.autor}
          onChange={atualizarCampo}
        />
      </div>
      <div>
        <label htmlFor="anoLivro">Ano</label>
        <input
          id="anoLivro"
          name="ano"
          type="number"
          value={livro.ano}
          onChange={atualizarCampo}
        />
      </div>
      <div>
        <label htmlFor="generoLivro">Gênero</label>
        <input
          id="generoLivro"
          name="genero"
          value={livro.genero}
          onChange={atualizarCampo}
        />
      </div>
      {mensagemErro && <p role="alert">{mensagemErro}</p>}
      <button type="submit" disabled={salvando}>
        {salvando
          ? 'Salvando...'
          : livroEditando
            ? 'Salvar alterações'
            : 'Cadastrar livro'}
      </button>
      {livroEditando && (
        <button type="button" onClick={onCancelar} disabled={salvando}>
          Cancelar
        </button>
      )}
    </form>
  );
}

export default FormularioLivro;
