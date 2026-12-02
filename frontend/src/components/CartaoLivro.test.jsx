import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CartaoLivro from './CartaoLivro';

const livro = { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899, genero: 'Romance' };

describe('CartaoLivro', () => {
  it('renderiza título, autor, ano e gênero do livro', () => {
    render(<CartaoLivro livro={livro} onEditar={() => {}} onExcluir={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Dom Casmurro' })).toBeInTheDocument();
    expect(screen.getByText('Machado de Assis')).toBeInTheDocument();
    expect(screen.getByText('1899')).toBeInTheDocument();
    expect(screen.getByText('Romance')).toBeInTheDocument();
  });

  it('chama onEditar com o livro ao clicar em Editar', () => {
    const onEditar = vi.fn();
    render(<CartaoLivro livro={livro} onEditar={onEditar} onExcluir={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }));

    expect(onEditar).toHaveBeenCalledWith(livro);
  });
});