const emprestimosModel = require("../models/emprestimoModel");
const livrosModel = require("../models/livroModel");
const leitoresModel = require("../models/leitorModel");
const { formatar, formatarLista } = require("../utils/formatarDocumento");
const { ErroAplicacao } = require("../utils/erroAplicacao");

const PRAZO_PADRAO_DIAS = 7;
const PRAZO_REDUZIDO_DIAS = 4;
const LIMITE_EMPRESTIMOS_ATIVOS = 3;
const DIAS_UTEIS_PARA_BLOQUEIO = 7;

function calcularDiasAtraso(dataPrevistaDevolucao, dataDevolucao) {
  const prazo = new Date(dataPrevistaDevolucao);
  const devolucao = new Date(dataDevolucao);
  const dias = Math.ceil((devolucao - prazo) / (1000 * 60 * 60 * 24));
  return Math.max(0, dias);
}

function contarDiasUteisAposPrazo(dataPrevistaDevolucao, dataAtual) {
  const prazo = new Date(dataPrevistaDevolucao);
  const atual = new Date(dataAtual);

  if (atual <= prazo) return 0;

  const data = new Date(prazo);
  data.setUTCDate(data.getUTCDate() + 1);

  let diasUteis = 0;
  while (data <= atual) {
    const diaDaSemana = data.getUTCDay();
    if (diaDaSemana !== 0 && diaDaSemana !== 6) diasUteis++;
    data.setUTCDate(data.getUTCDate() + 1);
  }
  return diasUteis;
}

async function verificarBloqueios() {
  const agora = new Date();
  const emAberto = await emprestimosModel.buscarTodas({ dataDevolucao: null });

  for (const emprestimo of emAberto) {
    const diasUteisAtraso = contarDiasUteisAposPrazo(
      emprestimo.dataPrevistaDevolucao,
      agora
    );
    if (diasUteisAtraso >= DIAS_UTEIS_PARA_BLOQUEIO) {
      await leitoresModel.atualizar(emprestimo.leitorId, { bloqueado: true });
    }
  }
}

async function listarEmprestimos() {
  return formatarLista(await emprestimosModel.buscarTodas());
}

async function listarHistoricoLeitor(leitorId) {
  const leitor = await leitoresModel.buscarPorId(leitorId);
  if (!leitor) throw new ErroAplicacao("Leitor não encontrado", 404);

  return formatarLista(await emprestimosModel.buscarTodas({ leitorId }));
}

async function cadastrarEmprestimo({ leitorId, livroId }) {
  await verificarBloqueios();

  const leitor = await leitoresModel.buscarPorId(leitorId);
  if (!leitor) throw new ErroAplicacao("Leitor não encontrado", 404);

  const livro = await livrosModel.buscarPorId(livroId);
  if (!livro) throw new ErroAplicacao("Livro não encontrado", 404);

  const livroEmprestado = await emprestimosModel.buscarTodas({
    livroId,
    dataDevolucao: null
  });
  if (livroEmprestado.length > 0) {
    throw new ErroAplicacao("Livro já está emprestado", 400);
  }

  if (leitor.bloqueado) throw new ErroAplicacao("Leitor bloqueado", 403);

  const ativos = await emprestimosModel.buscarTodas({
    leitorId,
    dataDevolucao: null
  });
  if (ativos.length >= LIMITE_EMPRESTIMOS_ATIVOS) {
    throw new ErroAplicacao(
      `Leitor já possui ${LIMITE_EMPRESTIMOS_ATIVOS} empréstimos ativos`,
      400
    );
  }

  const devolvidos = await emprestimosModel.buscarTodas({
    leitorId,
    dataDevolucao: { $ne: null }
  });
  const ultimoDevolvido = devolvidos.sort(
    (a, b) => new Date(b.dataDevolucao) - new Date(a.dataDevolucao)
  )[0];

  const prazoDias =
    ultimoDevolvido &&
    ultimoDevolvido.diasAtraso >= 1 &&
    ultimoDevolvido.diasAtraso <= 7
      ? PRAZO_REDUZIDO_DIAS
      : PRAZO_PADRAO_DIAS;

  const dataEmprestimo = new Date();
  const dataPrevistaDevolucao = new Date(dataEmprestimo);
  dataPrevistaDevolucao.setDate(dataPrevistaDevolucao.getDate() + prazoDias);

  let novo;
  try {
    novo = await emprestimosModel.inserir({
      leitorId,
      livroId,
      dataEmprestimo: dataEmprestimo.toISOString(),
      dataPrevistaDevolucao: dataPrevistaDevolucao.toISOString(),
      dataDevolucao: null
    });
  } catch (erro) {
    if (erro.code === 11000) {
      throw new ErroAplicacao("Livro já está emprestado", 400);
    }
    throw erro;
  }

  return formatar(novo);
}

async function devolverEmprestimo(id, dataDevolucaoInformada) {
  const emprestimo = await emprestimosModel.buscarPorId(id);
  if (!emprestimo) throw new ErroAplicacao("Empréstimo não encontrado", 404);

  if (emprestimo.dataDevolucao !== null) {
    throw new ErroAplicacao("Empréstimo já foi devolvido", 400);
  }

  const dataDevolucao = dataDevolucaoInformada
    ? new Date(dataDevolucaoInformada).toISOString()
    : new Date().toISOString();

  const diasAtraso = calcularDiasAtraso(
    emprestimo.dataPrevistaDevolucao,
    dataDevolucao
  );

  const atualizado = await emprestimosModel.atualizar(id, {
    dataDevolucao,
    diasAtraso
  });

  return formatar(atualizado);
}

module.exports = {
  listarEmprestimos,
  listarHistoricoLeitor,
  cadastrarEmprestimo,
  devolverEmprestimo
};
