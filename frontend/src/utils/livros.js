export function normalizarLivro(livro = {}) {
  const anoTexto =
    typeof livro.ano === 'string' ? livro.ano.trim() : livro.ano;

  return {
    titulo: String(livro.titulo ?? '').trim(),
    autor: String(livro.autor ?? '').trim(),
    ano: anoTexto === '' || anoTexto === undefined || anoTexto === null
      ? ''
      : Number(anoTexto),
    genero: String(livro.genero ?? '').trim()
  };
}

export function validarLivro(livro) {
  const dados = normalizarLivro(livro);

  if (!dados.titulo) {
    throw new Error('Informe o título do livro.');
  }
  if (!dados.autor) {
    throw new Error('Informe o autor do livro.');
  }
  if (!Number.isInteger(dados.ano) || dados.ano < 1) {
    throw new Error('Informe um ano válido para o livro.');
  }

  return true;
}

export function filtrarLivros(livros, termo = '') {
  const busca = String(termo).trim().toLocaleLowerCase();
  if (!busca) return livros;

  return livros.filter((livro) =>
    `${livro.titulo ?? ''} ${livro.autor ?? ''} ${livro.genero ?? ''}`
      .toLocaleLowerCase()
      .includes(busca)
  );
}
