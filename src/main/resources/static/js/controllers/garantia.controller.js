// ── GARANTIA CONTROLLER ───────────────────────────────────────────────────────
// Orquestra a página de solicitação de garantia
// ─────────────────────────────────────────────────────────────────────────────

const GarantiaController = {

  init() {
    Auth.check();
    SharedView.preencherUsuario();
    GarantiaView.renderLista(
      document.getElementById('gar-list'),
      GarantiaModel.analise
    );
    GarantiaView.renderHistorico(
      document.getElementById('gar-historico'),
      GarantiaModel.historico
    );
    Modal.init();
  },

  enviarSolicitacao(e) {
    e.preventDefault();
    const pedido  = document.getElementById('gar-pedido');
    const data    = document.getElementById('gar-data');
    const produto = document.getElementById('gar-produto');
    const defeito = document.getElementById('gar-defeito');
    const desc    = document.getElementById('gar-desc');
    const errorEl = document.getElementById('gar-error');
    const btn     = document.getElementById('btn-gar');

    [pedido, data, produto, defeito, desc].forEach(f => f.classList.remove('error'));
    errorEl.style.display = 'none';

    let valido = true;
    if (!pedido.value.trim())  { pedido.classList.add('error');  valido = false; }
    if (!data.value)           { data.classList.add('error');    valido = false; }
    if (!produto.value.trim()) { produto.classList.add('error'); valido = false; }
    if (!defeito.value)        { defeito.classList.add('error'); valido = false; }
    if (!desc.value.trim())    { desc.classList.add('error');    valido = false; }

    if (!valido) {
      errorEl.textContent = 'Preencha todos os campos obrigatórios.';
      errorEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.innerHTML = 'Enviando...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18" style="vertical-align:middle;margin-right:4px"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg> Solicitar Garantia';

      const protocolo = 'GAR-' + String(Math.floor(Math.random() * 9000) + 1000);
      GarantiaView.mostrarModal(pedido.value.trim(), protocolo);

      document.getElementById('form-garantia').reset();
      document.getElementById('gar-arquivo-nome').textContent = '';
    }, 1200);
  }
};

// Aliases globais para chamadas inline nos HTML
function enviarSolicitacao(e) { GarantiaController.enviarSolicitacao(e); }

GarantiaController.init();
