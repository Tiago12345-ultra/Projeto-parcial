import { useEffect, useState } from 'react';
import { apiGet, apiPost, apiPut } from '../api';
import './Emprestimos.css';

function formatarData(data) {
  if (!data) return '-';
  return new Date(data).toLocaleDateString('pt-BR');
}

function mensagemCadastro(status, mensagemPadrao) {
  if (status === 400) return 'O leitor já possui 3 empréstimos ativos ou o livro já está emprestado.';
  if (status === 403) return 'O leitor está bloqueado e não pode realizar empréstimos.';
  if (status === 404) return 'Leitor ou livro não encontrado.';
  return mensagemPadrao;
}

function Emprestimos({ livros, leitores }) {
  const [emprestimos, setEmprestimos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [leitorId, setLeitorId] = useState('');
  const [livroId, setLivroId] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState('');
  const [erroCadastro, setErroCadastro] = useState('');

  const [devolvendo, setDevolvendo] = useState(null);
  const [erroDevolucao, setErroDevolucao] = useState('');
  const [sucessoDevolucao, setSucessoDevolucao] = useState('');

  const [leitorHistoricoId, setLeitorHistoricoId] = useState('');
  const [historico, setHistorico] = useState([]);
  const [carregandoHistorico, setCarregandoHistorico] = useState(false);
  const [erroHistorico, setErroHistorico] = useState('');
  const [historicoConsultado, setHistoricoConsultado] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    apiGet('/emprestimos', { signal: controller.signal })
      .then((dadosEmprestimos) => {
        setEmprestimos(dadosEmprestimos);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setErro(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setCarregando(false);
      });

    return () => controller.abort();
  }, []);

  async function cadastrarEmprestimo(event) {
    event.preventDefault();

    setErroCadastro('');
    setSucesso('');

    if (!leitorId || !livroId) {
      setErroCadastro('Selecione um leitor e um livro.');
      return;
    }

    setSalvando(true);

    try {
      const novoEmprestimo = await apiPost('/emprestimos', { leitorId, livroId });

      setEmprestimos((anteriores) => [...anteriores, novoEmprestimo]);

      if (historicoConsultado && novoEmprestimo.leitorId === leitorHistoricoId) {
        setHistorico((anteriores) => [...anteriores, novoEmprestimo]);
      }

      setLeitorId('');
      setLivroId('');
      setSucesso('Empréstimo registrado com sucesso!');
    } catch (error) {
      setErroCadastro(mensagemCadastro(error.status, error.message));
    } finally {
      setSalvando(false);
    }
  }

  async function devolverEmprestimo(id) {
    if (!window.confirm('Deseja confirmar a devolução deste livro?')) return;

    setErroDevolucao('');
    setSucessoDevolucao('');
    setErroCadastro('');
    setSucesso('');
    setDevolvendo(id);

    try {
      const emprestimoAtualizado = await apiPut(`/emprestimos/${id}/devolucao`, {});

      const atualizar = (lista) =>
        lista.map((emprestimo) => (emprestimo.id === id ? emprestimoAtualizado : emprestimo));

      setEmprestimos(atualizar);
      setHistorico(atualizar);
      setSucessoDevolucao('Devolução registrada com sucesso!');
    } catch (error) {
      if (error.status === 400) {
        setErroDevolucao('Este empréstimo já foi devolvido.');
      } else if (error.status === 404) {
        setErroDevolucao('Empréstimo não encontrado.');
      } else {
        setErroDevolucao(error.message);
      }
    } finally {
      setDevolvendo(null);
    }
  }

  async function consultarHistorico(event) {
    event.preventDefault();

    setErroHistorico('');
    setHistorico([]);
    setHistoricoConsultado(false);

    if (!leitorHistoricoId) {
      setErroHistorico('Selecione um leitor.');
      return;
    }

    setCarregandoHistorico(true);

    try {
      const dados = await apiGet(`/emprestimos/leitor/${leitorHistoricoId}`);
      setHistorico(dados);
      setHistoricoConsultado(true);
    } catch (error) {
      if (error.status === 404) {
        setErroHistorico('Leitor não encontrado.');
      } else {
        setErroHistorico(error.message);
      }
    } finally {
      setCarregandoHistorico(false);
    }
  }

  const nomeLeitor = (id) =>
    leitores.find((leitor) => leitor.id === id)?.nome || `Leitor ${id}`;

  const tituloLivro = (id) =>
    livros.find((livro) => livro.id === id)?.titulo || `Livro ${id}`;

  return (
    <section className="emprestimos">
      <h2>Empréstimos</h2>

      <h3>Registrar empréstimo</h3>

      <form onSubmit={cadastrarEmprestimo}>
        <div>
          <label htmlFor="leitorEmprestimo">Leitor: </label>
          <select
            id="leitorEmprestimo"
            value={leitorId}
            onChange={(event) => setLeitorId(event.target.value)}
          >
            <option value="">Selecione um leitor</option>
            {leitores.map((leitor) => (
              <option key={leitor.id} value={leitor.id}>
                {leitor.nome}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="livroEmprestimo">Livro: </label>
          <select
            id="livroEmprestimo"
            value={livroId}
            onChange={(event) => setLivroId(event.target.value)}
          >
            <option value="">Selecione um livro</option>
            {livros.map((livro) => (
              <option key={livro.id} value={livro.id}>
                {livro.titulo}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={salvando || carregando || carregandoHistorico}
        >
          {salvando ? 'Registrando...' : 'Registrar empréstimo'}
        </button>
      </form>

      {sucesso && <p role="status">{sucesso}</p>}
      {erroCadastro && <p role="alert">{erroCadastro}</p>}

      <h3>Empréstimos cadastrados</h3>

      {sucessoDevolucao && <p role="status">{sucessoDevolucao}</p>}
      {erroDevolucao && <p role="alert">{erroDevolucao}</p>}
      {erro && <p>Erro: {erro}</p>}

      {carregando ? (
        <p>Carregando empréstimos...</p>
      ) : erro ? (
        <p>Não foi possível carregar os empréstimos.</p>
      ) : emprestimos.length === 0 ? (
        <p>Nenhum empréstimo cadastrado.</p>
      ) : (
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Leitor</th>
                <th>Livro</th>
                <th>Data do empréstimo</th>
                <th>Prazo de devolução</th>
                <th>Data da devolução</th>
                <th>Situação</th>
                <th>Dias de atraso</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {emprestimos.map((emprestimo) => (
                <tr key={emprestimo.id}>
                  <td>{emprestimo.id}</td>
                  <td>{nomeLeitor(emprestimo.leitorId)}</td>
                  <td>{tituloLivro(emprestimo.livroId)}</td>
                  <td>{formatarData(emprestimo.dataEmprestimo)}</td>
                  <td>{formatarData(emprestimo.dataPrevistaDevolucao)}</td>
                  <td>{formatarData(emprestimo.dataDevolucao)}</td>
                  <td>
                    <span
                      className={`situacao ${
                        emprestimo.dataDevolucao ? 'situacao-devolvido' : 'situacao-ativo'
                      }`}
                    >
                      {emprestimo.dataDevolucao ? 'Devolvido' : 'Ativo'}
                    </span>
                  </td>
                  <td>
                    {emprestimo.dataDevolucao ? emprestimo.diasAtraso ?? 0 : '-'}
                  </td>
                  <td>
                    {emprestimo.dataDevolucao ? (
                      'Concluído'
                    ) : (
                      <button
                        type="button"
                        disabled={devolvendo !== null || carregandoHistorico}
                        onClick={() => devolverEmprestimo(emprestimo.id)}
                      >
                        {devolvendo === emprestimo.id ? 'Devolvendo...' : 'Devolver'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <hr />

      <h3>Histórico de empréstimos por leitor</h3>

      <form onSubmit={consultarHistorico}>
        <div>
          <label htmlFor="leitorHistorico">Leitor:</label>
          <select
            id="leitorHistorico"
            value={leitorHistoricoId}
            disabled={carregandoHistorico || salvando || devolvendo !== null}
            onChange={(event) => {
              setLeitorHistoricoId(event.target.value);
              setHistorico([]);
              setHistoricoConsultado(false);
              setErroHistorico('');
            }}
          >
            <option value="">Selecione um leitor</option>
            {leitores.map((leitor) => (
              <option key={leitor.id} value={leitor.id}>
                {leitor.nome}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={carregandoHistorico || carregando || salvando || devolvendo !== null}
        >
          {carregandoHistorico ? 'Consultando...' : 'Consultar histórico'}
        </button>
      </form>

      {erroHistorico && <p role="alert">{erroHistorico}</p>}
      {carregandoHistorico && <p>Carregando histórico...</p>}

      {historicoConsultado && (
        <div>
          <div className="historico-resumo">
            <div className="resumo-card">
              <span>Total de empréstimos</span>
              <strong>{historico.length}</strong>
            </div>

            <div className="resumo-card resumo-ativos">
              <span>Empréstimos ativos</span>
              <strong>
                {historico.filter((emprestimo) => emprestimo.dataDevolucao === null).length}
              </strong>
            </div>

            <div className="resumo-card resumo-devolvidos">
              <span>Empréstimos devolvidos</span>
              <strong>
                {historico.filter((emprestimo) => emprestimo.dataDevolucao !== null).length}
              </strong>
            </div>
          </div>

          {historico.length === 0 ? (
            <p>Este leitor não possui empréstimos registrados.</p>
          ) : (
            <div className="tabela-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Livro</th>
                    <th>Data do empréstimo</th>
                    <th>Prazo de devolução</th>
                    <th>Data da devolução</th>
                    <th>Situação</th>
                    <th>Dias de atraso</th>
                  </tr>
                </thead>

                <tbody>
                  {historico.map((emprestimo) => (
                    <tr key={emprestimo.id}>
                      <td>{emprestimo.id}</td>
                      <td>{tituloLivro(emprestimo.livroId)}</td>
                      <td>{formatarData(emprestimo.dataEmprestimo)}</td>
                      <td>{formatarData(emprestimo.dataPrevistaDevolucao)}</td>
                      <td>{formatarData(emprestimo.dataDevolucao)}</td>
                      <td>
                        <span
                          className={`situacao ${
                            emprestimo.dataDevolucao ? 'situacao-devolvido' : 'situacao-ativo'
                          }`}
                        >
                          {emprestimo.dataDevolucao ? 'Devolvido' : 'Ativo'}
                        </span>
                      </td>
                      <td>{emprestimo.dataDevolucao ? emprestimo.diasAtraso ?? 0 : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Emprestimos;
