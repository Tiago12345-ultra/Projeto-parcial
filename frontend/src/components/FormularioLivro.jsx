import { useState } from 'react';
import { normalizarLivro, validarLivro } from '../utils/livros';

const CAMPOS_VAZIOS = { titulo: '', autor: '', ano: '', genero: '' };

function FormularioLivro({ livroEditando, salvando, erroApi, onSalvar, onCancelar }) {
  const [campos, setCampos] = useState(() =>
    livroEditando
      ? {
          titulo: livroEditando.titulo ?? '',
          autor: livroEditando.autor ?? '',
          ano: String(livroEditando.ano ?? ''),
          genero: livroEditando.genero ?? '',
        }
      : CAMPOS_VAZIOS
  );
  const [erroValidacao, setErroValidacao] = useState('');

  const editando = Boolean(livroEditando);

  function atualizarCampo(nome, valor) {
    setCampos((anteriores) => ({ ...anteriores, [nome]: valor }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const dados = normalizarLivro(campos);
      validarLivro(dados);
      setErroValidacao('');

      const ok = await onSalvar(dados);

      if (ok && !editando) {
        setCampos(CAMPOS_VAZIOS);
      }
    } catch (error) {
      setErroValidacao(error.message);
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <h2>{editando ? 'Editar livro' : 'Cadastrar livro'}</h2>

      <div className="campo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={campos.titulo}
          onChange={(event) => atualizarCampo('titulo', event.target.value)}
          placeholder="Ex.: Dom Casmurro"
        />
      </div>

      <div className="campo">
        <label htmlFor="autor">Autor</label>
        <input
          id="autor"
          value={campos.autor}
          onChange={(event) => atualizarCampo('autor', event.target.value)}
          placeholder="Ex.: Machado de Assis"
        />
      </div>

      <div className="campo">
        <label htmlFor="ano">Ano</label>
        <input
          id="ano"
          type="number"
          value={campos.ano}
          onChange={(event) => atualizarCampo('ano', event.target.value)}
          placeholder="Ex.: 1899"
        />
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero (opcional)</label>
        <input
          id="genero"
          value={campos.genero}
          onChange={(event) => atualizarCampo('genero', event.target.value)}
          placeholder="Ex.: Romance"
        />
      </div>

      {erroValidacao && <p role="alert" className="mensagem-erro">{erroValidacao}</p>}
      {erroApi && <p role="alert" className="mensagem-erro">{erroApi}</p>}

      <div className="formulario-acoes">
        <button type="submit" disabled={salvando}>
          {salvando
            ? 'Salvando...'
            : editando
              ? 'Salvar alterações'
              : 'Cadastrar livro'}
        </button>

        {editando && (
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioLivro;
