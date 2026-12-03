
import { useEffect, useState } from 'react';
import { apiGet, apiPost, apiPut, apiDelete } from './api';
import BuscaLivros from './components/BuscaLivros';
import FormularioLivro from './components/FormularioLivro';
import ListaLivros from './components/ListaLivros';
import FormularioLeitor from './components/FormularioLeitor';
import ListaLeitores from './components/ListaLeitores';
import Emprestimos from './components/Emprestimos';
import { filtrarLivros } from './utils/livros';
import './App.css';

function App() {
  const [livros, setLivros] = useState([]);
  const [carregandoLivros, setCarregandoLivros] = useState(true);
  const [erroLivros, setErroLivros] = useState('');
  const [erroFormularioLivro, setErroFormularioLivro] = useState('');
  const [sucessoLivro, setSucessoLivro] = useState('');
  const [salvandoLivro, setSalvandoLivro] = useState(false);
  const [editando, setEditando] = useState(null);
  const [pesquisa, setPesquisa] = useState('');

  const [leitores, setLeitores] = useState([]);
  const [carregandoLeitores, setCarregandoLeitores] = useState(true);
  const [erroLeitores, setErroLeitores] = useState('');
  const [erroFormularioLeitor, setErroFormularioLeitor] = useState('');
  const [sucessoLeitor, setSucessoLeitor] = useState('');
  const [salvandoLeitor, setSalvandoLeitor] = useState(false);
  const [editandoLeitor, setEditandoLeitor] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    apiGet('/livros', { signal: controller.signal })
      .then((dados) => {
        setLivros(dados);
        setErroLivros('');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setErroLivros(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCarregandoLivros(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    apiGet('/leitores', { signal: controller.signal })
      .then((dados) => {
        setLeitores(dados);
        setErroLeitores('');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setErroLeitores(error.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCarregandoLeitores(false);
        }
      });

    return () => controller.abort();
  }, []);

  async function salvarLivro(dados) {
    setSalvandoLivro(true);
    setErroFormularioLivro('');
    setSucessoLivro('');

    try {
      if (editando) {
        const atualizado = await apiPut(`/livros/${editando.id}`, dados);

        setLivros((anteriores) =>
          anteriores.map((livro) =>
            livro.id === editando.id ? atualizado : livro
          )
        );

        setEditando(null);
        setSucessoLivro('Livro atualizado com sucesso!');
      } else {
        const novo = await apiPost('/livros', dados);

        setLivros((anteriores) => [...anteriores, novo]);
        setSucessoLivro('Livro cadastrado com sucesso!');
      }

      return true;
    } catch (error) {
      setErroFormularioLivro(error.message);
      return false;
    } finally {
      setSalvandoLivro(false);
    }
  }

  function iniciarEdicao(livro) {
    setEditando(livro);
    setErroFormularioLivro('');
    setSucessoLivro('');
  }

  function cancelarEdicao() {
    setEditando(null);
    setErroFormularioLivro('');
  }

  async function excluirLivro(id) {
    if (!window.confirm('Deseja realmente excluir este livro?')) return;

    setErroLivros('');
    setSucessoLivro('');

    try {
      await apiDelete(`/livros/${id}`);

      setLivros((anteriores) =>
        anteriores.filter((livro) => livro.id !== id)
      );

      if (editando?.id === id) {
        cancelarEdicao();
      }
    } catch (error) {
      setErroLivros(error.message);
    }
  }

  async function salvarLeitor(dados) {
    setErroFormularioLeitor('');
    setSucessoLeitor('');

    const nomeExiste = leitores.some(
      (leitor) =>
        leitor.id !== editandoLeitor?.id &&
        leitor.nome.trim().toLowerCase() === dados.nome.trim().toLowerCase()
    );

    if (nomeExiste) {
      setErroFormularioLeitor(
        'Já existe um leitor cadastrado com esse nome.'
      );
      return false;
    }

    setSalvandoLeitor(true);

    try {
      if (editandoLeitor) {
        const atualizado = await apiPut(
          `/leitores/${editandoLeitor.id}`,
          dados
        );

        setLeitores((anteriores) =>
          anteriores.map((leitor) =>
            leitor.id === editandoLeitor.id ? atualizado : leitor
          )
        );

        setEditandoLeitor(null);
        setSucessoLeitor('Leitor atualizado com sucesso!');
      } else {
        const novo = await apiPost('/leitores', dados);

        setLeitores((anteriores) => [...anteriores, novo]);
        setSucessoLeitor('Leitor cadastrado com sucesso!');
      }

      return true;
    } catch (error) {
      setErroFormularioLeitor(error.message);
      return false;
    } finally {
      setSalvandoLeitor(false);
    }
  }

  function iniciarEdicaoLeitor(leitor) {
    setEditandoLeitor(leitor);
    setErroFormularioLeitor('');
    setSucessoLeitor('');
  }

  function cancelarEdicaoLeitor() {
    setEditandoLeitor(null);
    setErroFormularioLeitor('');
  }

  async function excluirLeitor(id) {
    if (!window.confirm('Deseja realmente excluir este leitor?')) return;

    setErroLeitores('');
    setSucessoLeitor('');

    try {
      await apiDelete(`/leitores/${id}`);

      setLeitores((anteriores) =>
        anteriores.filter((leitor) => leitor.id !== id)
      );

      if (editandoLeitor?.id === id) {
        cancelarEdicaoLeitor();
      }

      setSucessoLeitor('Leitor excluído com sucesso!');
    } catch (error) {
      setErroLeitores(error.message);
    }
  }

  const livrosFiltrados = filtrarLivros(livros, pesquisa);

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Biblioteca</h1>
        <p>Cadastre livros e leitores, registre empréstimos e devoluções.</p>
      </header>

      <section className="bloco" aria-labelledby="titulo-livros">
        <h2 id="titulo-livros">Livros</h2>

        <div className="conteudo">
          <section className="regiao regiao-formulario">
            <FormularioLivro
              key={editando?.id ?? 'novo'}
              livroEditando={editando}
              salvando={salvandoLivro}
              erroApi={erroFormularioLivro}
              onSalvar={salvarLivro}
              onCancelar={cancelarEdicao}
            />

            {sucessoLivro && (
              <p role="status" className="mensagem-sucesso">
                {sucessoLivro}
              </p>
            )}
          </section>

          <section className="regiao regiao-lista">
            <h3>Livros cadastrados</h3>

            <BuscaLivros valor={pesquisa} onChange={setPesquisa} />

            <ListaLivros
              livros={livrosFiltrados}
              carregando={carregandoLivros}
              erro={erroLivros}
              mensagemVazia={
                pesquisa.trim() === ''
                  ? 'Nenhum livro cadastrado.'
                  : 'Nenhum livro encontrado.'
              }
              onEditar={iniciarEdicao}
              onExcluir={excluirLivro}
            />
          </section>
        </div>
      </section>

      <section className="bloco" aria-labelledby="titulo-leitores">
        <h2 id="titulo-leitores">Leitores</h2>

        <div className="conteudo">
          <section className="regiao regiao-formulario">
            <FormularioLeitor
              key={editandoLeitor?.id ?? 'novo-leitor'}
              leitorEditando={editandoLeitor}
              salvando={salvandoLeitor}
              erroApi={erroFormularioLeitor}
              onSalvar={salvarLeitor}
              onCancelar={cancelarEdicaoLeitor}
            />

            {sucessoLeitor && (
              <p role="status" className="mensagem-sucesso">
                {sucessoLeitor}
              </p>
            )}
          </section>

          <section className="regiao regiao-lista">
            <h3>Leitores cadastrados</h3>

            <ListaLeitores
              leitores={leitores}
              carregando={carregandoLeitores}
              erro={erroLeitores}
              onEditar={iniciarEdicaoLeitor}
              onExcluir={excluirLeitor}
            />
          </section>
        </div>
      </section>

      <Emprestimos livros={livros} leitores={leitores} />
    </div>
  );
}

export default App;
