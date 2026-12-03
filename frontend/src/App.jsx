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
