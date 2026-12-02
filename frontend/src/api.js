// Helper único de comunicação com a API.
// Nenhum outro arquivo do front deve chamar fetch diretamente.

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

const MENSAGENS_STATUS = {
  400: 'Os dados enviados são inválidos.',
  403: 'Operação não permitida.',
  404: 'Item não encontrado.',
  500: 'Erro interno do servidor. Tente novamente mais tarde.',
};

export class ApiError extends Error {
  constructor(message, status, detalhe = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detalhe = detalhe;
  }
}

// Converte o status HTTP em uma mensagem amigável (função pura).
export function mensagemPorStatus(status) {
  return MENSAGENS_STATUS[status] ?? `Erro na requisição (status ${status}).`;
}

async function requisicao(caminho, opcoes = {}) {
  const config = {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...opcoes.headers,
    },
  };

  if (config.body !== undefined && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
  }

  let resposta;

  try {
    resposta = await fetch(`${BASE_URL}${caminho}`, config);
  } catch (error) {
    // Cancelamento via AbortController não é erro de conexão.
    if (error.name === 'AbortError') throw error;
    throw new ApiError(
      'Não foi possível conectar à API. Verifique se o servidor está rodando.',
      0
    );
  }

  if (!resposta.ok) {
    let detalhe = null;
    try {
      const corpo = await resposta.json();
      detalhe = corpo?.mensagem ?? null;
    } catch {
      detalhe = null;
    }
    throw new ApiError(mensagemPorStatus(resposta.status), resposta.status, detalhe);
  }

  if (resposta.status === 204) return null;

  return resposta.json();
}

export const apiGet = (caminho, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: 'GET' });

export const apiPost = (caminho, dados, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: 'POST', body: dados });

export const apiPut = (caminho, dados, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: 'PUT', body: dados });

export const apiDelete = (caminho, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: 'DELETE' });
