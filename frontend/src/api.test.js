import { describe, it, expect, vi, afterEach } from 'vitest';
import { apiGet, apiPost, ApiError } from './api';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('helper de API', () => {
  it('busca os livros e devolve o JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => [{ id: '1', titulo: 'Dom Casmurro' }],
    }));

    const dados = await apiGet('/livros');

    expect(dados[0].titulo).toBe('Dom Casmurro');
  });

  it('envia JSON com Content-Type no POST', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ({ id: '2' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await apiPost('/livros', { titulo: 'O Pequeno Príncipe' });

    const [, config] = fetchMock.mock.calls[0];
    expect(config.method).toBe('POST');
    expect(config.headers['Content-Type']).toBe('application/json');
    expect(config.body).toBe(JSON.stringify({ titulo: 'O Pequeno Príncipe' }));
  });

  it('lança ApiError com mensagem por status quando a resposta falha', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ mensagem: 'Livro não encontrado' }),
    }));

    const erro = await apiGet('/livros/99').catch((e) => e);

    expect(erro).toBeInstanceOf(ApiError);
    expect(erro.status).toBe(404);
    expect(erro.message).toBe('Item não encontrado.');
    expect(erro.detalhe).toBe('Livro não encontrado');
  });

  it('informa ao usuário quando a API está fora do ar', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(apiGet('/livros')).rejects.toThrow(
      'Não foi possível conectar à API'
    );
  });

  it('repassa o cancelamento (AbortError) sem transformar em erro de conexão', async () => {
    const abortError = new DOMException('Aborted', 'AbortError');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError));

    await expect(apiGet('/livros')).rejects.toMatchObject({ name: 'AbortError' });
  });
});
