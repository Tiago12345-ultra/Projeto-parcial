import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { apiGet, apiDelete } from './api';

vi.mock('./api', () => ({
  apiGet: vi.fn(),
  apiPost: vi.fn(),
  apiPut: vi.fn(),
  apiDelete: vi.fn(),
}));

const livrosMock = [
  { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
  { id: '2', titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', ano: 1943 },
];

const leitoresMock = [
  { id: 'l1', nome: 'Ana Souza', email: 'ana@exemplo.com', bloqueado: false },
];

describe('Tela de livros', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    apiGet.mockImplementation(async (rota) => {
      if (rota === '/livros') return livrosMock;
      if (rota === '/leitores') return leitoresMock;
      if (rota === '/emprestimos') return [];
      throw new Error(`Rota não simulada: ${rota}`);
    });
  });

  it('mostra os livros cadastrados', async () => {
    render(<App />);

    const lista = await screen.findByRole('list', { name: 'Livros cadastrados' });

    expect(within(lista).getByText('Dom Casmurro')).toBeInTheDocument();
    expect(within(lista).getByText('O Pequeno Príncipe')).toBeInTheDocument();
  });

  it('filtra a lista pela busca sem fazer nova requisição', async () => {
    render(<App />);

    const lista = await screen.findByRole('list', { name: 'Livros cadastrados' });

    fireEvent.change(screen.getByPlaceholderText('Pesquisar por título ou autor'), {
      target: { value: 'dom' },
    });

    expect(within(lista).getByText('Dom Casmurro')).toBeInTheDocument();
    expect(within(lista).queryByText('O Pequeno Príncipe')).not.toBeInTheDocument();

    const chamadasLivros = apiGet.mock.calls.filter(([rota]) => rota === '/livros');
    expect(chamadasLivros).toHaveLength(1);
  });

  it('não envia o formulário quando campos obrigatórios estão vazios', async () => {
    const { apiPost } = await import('./api');
    render(<App />);

    await screen.findByRole('list', { name: 'Livros cadastrados' });

    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar livro' }));

    expect(await screen.findByText('Informe o título do livro.')).toBeInTheDocument();
    expect(apiPost).not.toHaveBeenCalled();
  });

  it('remove o livro da lista ao excluir, sem refazer o GET', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    apiDelete.mockResolvedValue({ mensagem: 'Livro excluído com sucesso' });

    render(<App />);

    const lista = await screen.findByRole('list', { name: 'Livros cadastrados' });
    const primeiroCartao = within(lista).getByText('Dom Casmurro').closest('article');

    fireEvent.click(within(primeiroCartao).getByRole('button', { name: 'Excluir' }));

    expect(apiDelete).toHaveBeenCalledWith('/livros/1');
    await waitFor(() =>
      expect(within(lista).queryByText('Dom Casmurro')).not.toBeInTheDocument()
    );
    expect(apiGet.mock.calls.filter(([rota]) => rota === '/livros')).toHaveLength(1);
  });

});

describe('Tela de leitores', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    apiGet.mockImplementation(async (rota) => {
      if (rota === '/livros') return livrosMock;
      if (rota === '/leitores') return leitoresMock;
      if (rota === '/emprestimos') return [];
      throw new Error(`Rota não simulada: ${rota}`);
    });
  });

  it('lista os leitores cadastrados com o nome e o e-mail', async () => {
    render(<App />);

    const lista = await screen.findByRole('list', { name: 'Leitores cadastrados' });

    expect(within(lista).getByText('Ana Souza')).toBeInTheDocument();
    expect(within(lista).getByText('ana@exemplo.com')).toBeInTheDocument();
  });

  it('não cadastra leitor com e-mail inválido e não chama a API', async () => {
    const { apiPost } = await import('./api');
    render(<App />);

    await screen.findByRole('list', { name: 'Leitores cadastrados' });

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Carlos' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'carlos' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar leitor' }));

    expect(await screen.findByText('Informe um e-mail válido.')).toBeInTheDocument();
    expect(apiPost).not.toHaveBeenCalled();
  });

  it('cadastra um leitor e o mostra na lista sem recarregar', async () => {
    const { apiPost } = await import('./api');
    apiPost.mockResolvedValue({ id: 'l2', nome: 'Carlos Lima', email: 'carlos@exemplo.com', bloqueado: false });

    render(<App />);

    const lista = await screen.findByRole('list', { name: 'Leitores cadastrados' });

    fireEvent.change(screen.getByLabelText('Nome'), { target: { value: 'Carlos Lima' } });
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'Carlos@Exemplo.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar leitor' }));

    expect(await within(lista).findByText('Carlos Lima')).toBeInTheDocument();
    expect(apiPost).toHaveBeenCalledWith('/leitores', {
      nome: 'Carlos Lima',
      email: 'carlos@exemplo.com',
    });
    expect(apiGet.mock.calls.filter(([rota]) => rota === '/leitores')).toHaveLength(1);
  });
});
