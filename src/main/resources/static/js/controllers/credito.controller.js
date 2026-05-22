// ── CRÉDITO CONTROLLER ────────────────────────────────────────────────────────
// Orquestra a página de solicitação de crédito
// ─────────────────────────────────────────────────────────────────────────────

const CreditoController = {

  init() {
    Auth.check();
    SharedView.preencherUsuario();
    CreditoView.renderLista(
      document.getElementById('cred-list'),
      CreditoModel.andamento
    );
    CreditoView.renderHistorico(
      document.getElementById('cred-historico'),
      CreditoModel.historico
    );
    Modal.init();
  },

  enviarCredito(e) {
    e.preventDefault();
    const limite        = document.getElementById('cred-limite');
    const finalidade    = document.getElementById('cred-finalidade');
    const faturamento   = document.getElementById('cred-faturamento');
    const justificativa = document.getElementById('cred-justificativa');
    const errorEl       = document.getElementById('cred-error');
    const btn           = document.getElementById('btn-cred');

    [limite, finalidade, faturamento, justificativa].forEach(f => f.classList.remove('error'));
    errorEl.style.display = 'none';

    let valido = true;
    if (!limite.value.trim())         { limite.classList.add('error');        valido = false; }
    if (!finalidade.value)            { finalidade.classList.add('error');    valido = false; }
    if (!faturamento.value.trim())    { faturamento.classList.add('error');   valido = false; }
    if (!justificativa.value.trim())  { justificativa.classList.add('error'); valido = false; }

    if (!valido) {
      errorEl.textContent = 'Preencha todos os campos obrigatórios.';
      errorEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.innerHTML = 'Enviando...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18" style="vertical-align:middle;margin-right:4px"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 21z"/></svg> Enviar Solicitação';

      const protocolo = 'CRE-' + String(Math.floor(Math.random() * 9000) + 1000);
      CreditoView.mostrarModal(limite.value, protocolo);

      document.getElementById('form-credito').reset();
      document.getElementById('cred-arquivo-nome').textContent = '';
    }, 1200);
  }
};

// Aliases globais para chamadas inline nos HTML
function enviarCredito(e) { CreditoController.enviarCredito(e); }

CreditoController.init();
