import { describe, it, expect } from 'vitest';
import { normalizarLeitor, validarLeitor } from './leitores';

describe('normalizarLeitor', () => {
  it('remove espaços e deixa o e-mail em minúsculas', () => {
    expect(normalizarLeitor({ nome: '  Ana Souza ', email: ' Ana@Exemplo.COM ' })).toEqual({
      nome: 'Ana Souza',
      email: 'ana@exemplo.com',
    });
  });
});

describe('validarLeitor', () => {
  it('lança erro quando o nome está vazio', () => {
    expect(() => validarLeitor({ nome: '', email: 'ana@exemplo.com' })).toThrow(
      'Informe o nome do leitor.'
    );
  });

  it('lança erro quando o e-mail não tem formato válido', () => {
    expect(() => validarLeitor({ nome: 'Ana', email: 'ana.exemplo' })).toThrow(
      'Informe um e-mail válido.'
    );
  });

  it('aceita um leitor com nome e e-mail válidos', () => {
    expect(validarLeitor({ nome: 'Ana', email: 'ana@exemplo.com' })).toBe(true);
  });
});
