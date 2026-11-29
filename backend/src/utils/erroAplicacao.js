class ErroAplicacao extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.status = status;
  }
}

module.exports = { ErroAplicacao };