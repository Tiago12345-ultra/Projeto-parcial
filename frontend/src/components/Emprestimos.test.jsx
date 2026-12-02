import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import Emprestimos from './Emprestimos';
import { apiGet, apiPost, apiPut } from '../api';

vi.mock('../api', () => ({
  apiGet: vi.fn(),
  apiPost: vi.fn(),
  apiPut: vi.fn(),
}));

const LEITOR_ID = '672a1f9c8e4b3d2a1c0b9e01';
const LIVRO_ID = '672a1f9c8e4b3d2a1c0b9e02';

const livros = [{ id: LIVRO_ID, titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 }];
const leitores = [{ id: LEITOR_ID, nome: 'Leitor de Teste', bloqueado: false }];

const emprestimoAtivo = {
  id: 'e1',
  leitorId: LEITOR_ID,
  livroId: LIVRO_ID,
  dataEmprestimo: '2026-11-27T12:00:00.000Z',
  dataPrevistaDevolucao: '2026-12-04T12:00:00.000Z',
  dataDevolucao: null,
};

const emprestimoDevolvido = {
  ...emprestimoAtivo,
  dataDevolucao: '2026-11-30T12:00:00.000Z',
  diasAtraso: 0,
};

function simularApi(emprestimos = [], historico = emprestimos) {
  apiGet.mockImplementation(async (rota) => {
    if (rota === '/emprestimos') return emprestimos;
    if (rota === `/emprestimos/leitor/${LEITOR_ID}`) return historico;
    throw new Error(`Rota não simulada: ${rota}`);
  });
}

const selecionar = (elemento, valor) => fireEvent.change(elemento, { target: { value: valor } });

async function registrarEmprestimo() {
  selecionar(document.getElementById('leitorEmprestimo'), LEITOR_ID);
  selecionar(document.getElementById('livroEmprestimo'), LIVRO_ID);
  fireEvent.click(screen.getByRole('button', { name: 'Registrar empréstimo' }));
}

describe('Módulo de empréstimos', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    simularApi();
  });

  it('mostra mensagem quando não há empréstimos', async () => {
    render(<Emprestimos livros={livros} leitores={leitores} />);

    expect(await screen.findByText('Nenhum empréstimo cadastrado.')).toBeInTheDocument();
  });

  it('lista os empréstimos com nome do leitor e título do livro', async () => {
    simularApi([emprestimoAtivo]);

    render(<Emprestimos livros={livros} leitores={leitores} />);

    const tabela = await screen.findByRole('table');

    expect(within(tabela).getByText('Leitor de Teste')).toBeInTheDocument();
    expect(within(tabela).getByText('Dom Casmurro')).toBeInTheDocument();
    expect(within(tabela).getByText('Ativo')).toBeInTheDocument();
  });

  it('envia os ids como strings, sem converter para número (regressão do bug de _id)', async () => {
    apiPost.mockResolvedValue(emprestimoAtivo);

    render(<Emprestimos livros={livros} leitores={leitores} />);
    await screen.findByText('Nenhum empréstimo cadastrado.');

    await registrarEmprestimo();

    expect(apiPost).toHaveBeenCalledWith('/emprestimos', {
      leitorId: LEITOR_ID,
      livroId: LIVRO_ID,
    });

    expect(await screen.findByText('Empréstimo registrado com sucesso!')).toBeInTheDocument();
  });

  it('mostra a mensagem de limite quando a API responde 400', async () => {
    apiPost.mockRejectedValue({ status: 400 });

    render(<Emprestimos livros={livros} leitores={leitores} />);
    await screen.findByText('Nenhum empréstimo cadastrado.');

    await registrarEmprestimo();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'O leitor já possui 3 empréstimos ativos.'
    );
  });

  it('mostra a mensagem de bloqueio quando a API responde 403', async () => {
    apiPost.mockRejectedValue({ status: 403 });

    render(<Emprestimos livros={livros} leitores={leitores} />);
    await screen.findByText('Nenhum empréstimo cadastrado.');

    await registrarEmprestimo();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'O leitor está bloqueado e não pode realizar empréstimos.'
    );
  });

  it('registra a devolução quando o usuário confirma', async () => {
    simularApi([emprestimoAtivo]);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    apiPut.mockResolvedValue(emprestimoDevolvido);

    render(<Emprestimos livros={livros} leitores={leitores} />);

    fireEvent.click(await screen.findByRole('button', { name: 'Devolver' }));

    expect(apiPut).toHaveBeenCalledWith(`/emprestimos/e1/devolucao`, {});
    expect(await screen.findByText('Devolução registrada com sucesso!')).toBeInTheDocument();
    expect(screen.getByText('Devolvido')).toBeInTheDocument();
  });

  it('não devolve quando o usuário cancela a confirmação', async () => {
    simularApi([emprestimoAtivo]);
    vi.spyOn(window, 'confirm').mockReturnValue(false);

    render(<Emprestimos livros={livros} leitores={leitores} />);

    fireEvent.click(await screen.findByRole('button', { name: 'Devolver' }));

    expect(apiPut).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Devolver' })).toBeInTheDocument();
  });

  it('consulta o histórico e mostra o resumo do leitor', async () => {
    simularApi([emprestimoAtivo], [emprestimoAtivo, { ...emprestimoDevolvido, id: 'e2' }]);

    render(<Emprestimos livros={livros} leitores={leitores} />);
    await screen.findByRole('table');

    selecionar(document.getElementById('leitorHistorico'), LEITOR_ID);
    fireEvent.click(screen.getByRole('button', { name: 'Consultar histórico' }));

    expect(apiGet).toHaveBeenCalledWith(`/emprestimos/leitor/${LEITOR_ID}`);
    expect(await screen.findByText('Total de empréstimos')).toBeInTheDocument();
    expect(screen.getByText('Empréstimos ativos').parentElement).toHaveTextContent('1');
    expect(screen.getByText('Empréstimos devolvidos').parentElement).toHaveTextContent('1');
  });
});
