body {
  background-color: #0f1115;
}

.app {
  box-sizing: border-box;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 64px;
  font-family: "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
  color: #e2e8f0;
  text-align: left;
}

.app *,
.app *::before,
.app *::after {
  box-sizing: border-box;
}

.cabecalho {
  margin-bottom: 32px;
}

.cabecalho h1 {
  margin: 0 0 6px;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #f8fafc;
}

.cabecalho p {
  margin: 0;
  font-size: 15px;
  color: #94a3b8;
}

.bloco {
  margin-bottom: 32px;
  padding: 28px;
  background-color: #17191f;
  border: 1px solid #334155;
  border-radius: 16px;
  box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
}

.bloco > h2 {
  margin: 0 0 24px;
  font-size: 24px;
  font-weight: 700;
  color: #f8fafc;
}

.conteudo {
  display: grid;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.regiao-formulario,
.regiao-lista {
  min-width: 0;
}

.regiao-lista h3 {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  color: #e2e8f0;
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
}

.formulario h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #f8fafc;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.campo label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #94a3b8;
}

.campo input,
.campo select,
.campo textarea,
.busca {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  font: inherit;
  font-size: 15px;
  color: #f8fafc;
  background-color: #0f172a;
  border: 1px solid #475569;
  border-radius: 8px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.campo input::placeholder,
.busca::placeholder {
  color: #64748b;
}

.campo input:hover,
.campo select:hover,
.campo textarea:hover,
.busca:hover {
  border-color: rgba(148, 163, 184, 0.5);
}

.campo input:focus,
.campo select:focus,
.campo textarea:focus,
.busca:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.45);
}

.busca {
  margin-bottom: 16px;
  padding-left: 16px;
  border-radius: 999px;
}

.app button {
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s, box-shadow 0.2s, transform 0.1s, opacity 0.2s;
}

.app button:active:not(:disabled) {
  transform: translateY(1px);
}

.app button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.app button:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 3px;
}

.formulario button {
  min-height: 44px;
  padding: 0 22px;
  color: #ffffff;
  background-color: #2563eb;
  border: none;
  box-shadow: 0 6px 16px -6px rgba(59, 130, 246, 0.6);
}

.formulario button:hover:not(:disabled) {
  background-color: #1d4ed8;
  box-shadow: 0 8px 20px -6px rgba(59, 130, 246, 0.7);
}

.formulario button[type="button"] {
  color: #e2e8f0;
  background-color: transparent;
  border: 1px solid #475569;
  box-shadow: none;
}

.formulario button[type="button"]:hover:not(:disabled) {
  background-color: #334155;
}

.lista-cartoes {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.lista-cartoes > li,
.regiao-lista ul > li {
  padding: 18px 20px;
  background-color: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  transition: border-color 0.2s, background-color 0.2s, transform 0.2s;
}

.lista-cartoes > li:hover,
.regiao-lista ul > li:hover {
  border-color: rgba(96, 165, 250, 0.5);
  background-color: #263244;
  transform: translateY(-1px);
}

.lista-cartoes h2,
.lista-cartoes h3,
.lista-cartoes h4,
.lista-cartoes strong,
.regiao-lista ul > li > strong,
.regiao-lista ul > li > h2,
.regiao-lista ul > li > h3,
.regiao-lista ul > li > h4 {
  display: block;
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 700;
  color: #f8fafc;
}

.lista-cartoes p,
.regiao-lista ul > li > p,
.regiao-lista ul > li > span,
.regiao-lista ul > li > div {
  margin: 3px 0;
  font-size: 14px;
  color: #94a3b8;
}

.lista-cartoes button,
.regiao-lista ul > li button {
  margin: 12px 8px 0 0;
  padding: 7px 14px;
  font-size: 13px;
  color: #e2e8f0;
  background-color: transparent;
  border: 1px solid #475569;
  border-radius: 8px;
}

.lista-cartoes button:hover:not(:disabled),
.regiao-lista ul > li button:hover:not(:disabled) {
  background-color: #334155;
}

.lista-cartoes button:last-of-type,
.regiao-lista ul > li button:last-of-type {
  color: #fecaca;
  background-color: rgba(127, 29, 29, 0.3);
  border-color: rgba(248, 113, 113, 0.35);
}

.lista-cartoes button:last-of-type:hover:not(:disabled),
.regiao-lista ul > li button:last-of-type:hover:not(:disabled) {
  background-color: rgba(127, 29, 29, 0.5);
}

.mensagem-erro,
[role="alert"] {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.5;
  color: #fecaca;
  background-color: rgba(127, 29, 29, 0.35);
  border: 1px solid rgba(248, 113, 113, 0.35);
  border-radius: 8px;
}

.mensagem-sucesso,
[role="status"] {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 12px 0;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.5;
  color: #bbf7d0;
  background-color: rgba(20, 83, 45, 0.35);
  border: 1px solid rgba(74, 222, 128, 0.35);
  border-radius: 8px;
}

@media (max-width: 860px) {
  .conteudo {
    grid-template-columns: 1fr;
  }

  .bloco {
    padding: 20px;
  }

  .cabecalho h1 {
    font-size: 26px;
  }
}
