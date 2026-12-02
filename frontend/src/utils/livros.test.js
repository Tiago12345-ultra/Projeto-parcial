import { describe, it, expect } from 'vitest';
import { normalizarLivro, validarLivro, filtrarLivros } from './livros';
import { mensagemPorStatus } from '../api';

const livros = [
  { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
  { id: '2', titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', ano: 1943 },
];

describe('normalizarLivro', () => {
  it('remove espaços e converte o ano para número', () => {
    expect(
      normalizarLivro({ titulo: '  Dom Casmurro ', autor: ' Machado ', ano: '1899', genero: ' Romance ' })
    ).toEqual({ titulo: 'Dom Casmurro', autor: 'Machado', ano: 1899, genero: 'Romance' });
  });

  it('mantém o ano vazio como string vazia para a validação acusar', () => {
    expect(normalizarLivro({ titulo: 'X', autor: 'Y', ano: '   ' }).ano).toBe('');
  });
});

describe('validarLivro', () => {
  it('lança erro quando o título está vazio', () => {
    expect(() =>
      validarLivro({ titulo: '', autor: 'Machado', ano: 1899 })
    ).toThrow('Informe o título do livro.');
  });

  it('lança erro quando o ano não é um número inteiro', () => {
    expect(() =>
      validarLivro({ titulo: 'Dom Casmurro', autor: 'Machado', ano: '' })
    ).toThrow('Informe um ano válido para o livro.');
  });

  it('retorna true quando todos os campos obrigatórios estão preenchidos', () => {
    expect(validarLivro({ titulo: 'Dom Casmurro', autor: 'Machado', ano: 1899 })).toBe(true);
  });
});

describe('filtrarLivros', () => {
  it('filtra por título ignorando maiúsculas e minúsculas', () => {
    expect(filtrarLivros(livros, 'dom')).toHaveLength(1);
    expect(filtrarLivros(livros, 'DOM')[0].titulo).toBe('Dom Casmurro');
  });

  it('filtra também pelo autor', () => {
    expect(filtrarLivros(livros, 'saint')[0].id).toBe('2');
  });

  it('retorna a lista inteira quando o termo está vazio', () => {
    expect(filtrarLivros(livros, '   ')).toHaveLength(2);
  });
});

describe('mensagemPorStatus', () => {
  it('traduz 404 para uma mensagem amigável', () => {
    expect(mensagemPorStatus(404)).toBe('Item não encontrado.');
  });

  it('usa uma mensagem genérica para status desconhecidos', () => {
    expect(mensagemPorStatus(418)).toBe('Erro na requisição (status 418).');
  });
});