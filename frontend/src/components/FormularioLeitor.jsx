
import { useState } from 'react';
import { normalizarLeitor, validarLeitor } from '../utils/leitores';

const CAMPOS_VAZIOS = { nome: '', email: '' };

function FormularioLeitor({
  leitorEditando,
  salvando,
  erroApi,
  onSalvar,
  onCancelar,
}) {
  const [campos, setCampos] = useState(
    leitorEditando
      ? { nome: leitorEditando.nome, email: leitorEditando.email }
      : CAMPOS_VAZIOS
  );

  const [erroValidacao, setErroValidacao] = useState('');

  function atualizarCampo(nome, valor) {
    setCampos((anteriores) => ({ ...anteriores, [nome]: valor }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const dados = normalizarLeitor(campos);
      validarLeitor(dados);
      setErroValidacao('');

      const ok = await onSalvar(dados);

      if (ok) {
        setCampos(CAMPOS_VAZIOS);
      }
    } catch (error) {
      setErroValidacao(error.message);
    }
  }

  function cancelar() {
    setCampos(CAMPOS_VAZIOS);
    setErroValidacao('');
    onCancelar();
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <h2>{leitorEditando ? 'Editar leitor' : 'Cadastrar leitor'}</h2>

      <div className="campo">
        <label htmlFor="nomeLeitor">Nome</label>
        <input
          id="nomeLeitor"
          value={campos.nome}
          onChange={(event) => atualizarCampo('nome', event.target.value)}
          placeholder="Ex.: Ana Souza"
        />
      </div>

      <div className="campo">
        <label htmlFor="emailLeitor">E-mail</label>
        <input
          id="emailLeitor"
          type="email"
          value={campos.email}
          onChange={(event) => atualizarCampo('email', event.target.value)}
          placeholder="Ex.: ana@exemplo.com"
        />
      </div>

      {erroValidacao && (
        <p role="alert" className="mensagem-erro">
          {erroValidacao}
        </p>
      )}

      {erroApi && (
        <p role="alert" className="mensagem-erro">
          {erroApi}
        </p>
      )}

      <div className="formulario-acoes">
        <button type="submit" disabled={salvando}>
          {salvando
            ? 'Salvando...'
            : leitorEditando
              ? 'Salvar alterações'
              : 'Cadastrar leitor'}
        </button>

        {leitorEditando && (
          <button
            type="button"
            onClick={cancelar}
            disabled={salvando}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioLeitor;
