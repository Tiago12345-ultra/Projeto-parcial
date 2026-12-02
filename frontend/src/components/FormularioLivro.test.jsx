import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FormularioLivro from './FormularioLivro';

describe('FormularioLivro', () => {
  it('mostra mensagem de validação ao enviar vazio e não chama onSalvar', async () => {
    const onSalvar = vi.fn();
    render(
      <FormularioLivro livroEditando={null} salvando={false} erroApi="" onSalvar={onSalvar} onCancelar={() => {}} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar livro' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Informe o título do livro.');
    expect(onSalvar).not.toHaveBeenCalled();
  });

  it('preenche os campos e mostra Cancelar no modo edição', () => {
    const onCancelar = vi.fn();
    const livro = { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899, genero: 'Romance' };

    render(
      <FormularioLivro livroEditando={livro} salvando={false} erroApi="" onSalvar={() => {}} onCancelar={onCancelar} />
    );

    expect(screen.getByLabelText('Título')).toHaveValue('Dom Casmurro');
    expect(screen.getByLabelText('Ano')).toHaveValue(1899);
    expect(screen.getByRole('button', { name: 'Salvar alterações' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(onCancelar).toHaveBeenCalled();
  });
});
