
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizarLeitor(dados = {}) {
  return {
    nome: String(dados.nome ?? '').trim(),
    email: String(dados.email ?? '').trim().toLowerCase(),
  };
}

export function validarLeitor(dados = {}) {
  if (!dados.nome) {
    throw new Error('Informe o nome do leitor.');
  }

  if (!dados.email) {
    throw new Error('Informe o e-mail do leitor.');
  }

  if (!EMAIL_REGEX.test(dados.email)) {
    throw new Error('Informe um e-mail válido.');
  }

  return true;
}
