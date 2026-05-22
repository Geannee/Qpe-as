// ── PEDIDOS VIEW ──────────────────────────────────────────────────────────────
// Renderização da tela de listagem de pedidos
// ─────────────────────────────────────────────────────────────────────────────

const PedidosView = {

  /** Renderiza a tabela com linhas expandíveis */
  renderTabela(tbody, pedidos) {
    tbody.innerHTML = pedidos.map(p => `
      <tr class="pedido-row" id="row-${p.id.replace('#','')}">
        <td class="pedido-id">${p.id}</td>
        <td>${p.data}</td>
        <td class="pedido-itens">${p.itens}</td>
        <td class="pedido-total">${p.total}</td>
        <td>
          <span class="badge-status ${p.statusClass}">
            ${PedidosModel.statusIcone[p.status]} ${p.status}
          </span>
        </td>
        <td class="pedido-previsao">${p.previsao !== '—' ? p.previsao : '—'}</td>
        <td>
          <button class="btn-detalhes" id="btn-${p.id.replace('#','')}" onclick="PedidosController.toggleDetalhe('${p.id}')">
            Ver detalhes ▾
          </button>
        </td>
      </tr>
      <tr class="detalhe-row" id="detalhe-${p.id.replace('#','')}">
        <td colspan="7" class="detalhe-td">
          ${this.renderPainel(p)}
        </td>
      </tr>
    `).join('');
  },

  /** Painel expandido com orçamento e status */
  renderPainel(p) {
    const passos = ['Pedido Realizado', 'Aguardando Pagamento', 'Em Separação', 'Em Viagem', 'Entregue'];
    const idx = { 'Aguardando Pagamento': 1, 'Em Separação': 2, 'Em Viagem': 3, 'Entregue': 4, 'Cancelado': -1 };
    const atual = idx[p.status] ?? 0;

    const timeline = passos.map((passo, i) => `
      <div class="tl-passo ${i <= atual && p.status !== 'Cancelado' ? 'tl-ativo' : ''}">
        <div class="tl-bolinha">${i <= atual && p.status !== 'Cancelado' ? '✓' : i + 1}</div>
        <span>${passo}</span>
      </div>
    `).join('');

    const statusOpcoes = Object.keys(PedidosModel.statusIcone).map(s =>
      `<option value="${s}" ${s === p.status ? 'selected' : ''}>${PedidosModel.statusIcone[s]} ${s}</option>`
    ).join('');

    const itensList = p.itens.split(',').map(i => `
      <div class="orcamento-item">
        <span class="oi-icone"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"/></svg></span>
        <span class="oi-nome">${i.trim()}</span>
      </div>
    `).join('');

    return `
      <div class="detalhe-painel">

        <!-- Orçamento -->
        <div class="dp-secao">
          <div class="dp-secao-titulo">Orçamento</div>
          <div class="orcamento-itens">${itensList}</div>
          <div class="orcamento-total">
            <span>Total do pedido</span>
            <strong>${p.total}</strong>
          </div>
          <div class="orcamento-meta">
            <span>Data: <strong>${p.data}</strong></span>
            <span>Previsão: <strong>${p.previsao !== '—' ? p.previsao : 'A definir'}</strong></span>
          </div>
        </div>

        <!-- Status -->
        <div class="dp-secao">
          <div class="dp-secao-titulo">Status do Pedido</div>
          <div class="status-selector">
            <label class="status-sel-label">Alterar status:</label>
            <select class="status-select" id="sel-${p.id.replace('#','')}"
              onchange="PedidosController.atualizarStatus('${p.id}', this.value)">
              ${statusOpcoes}
            </select>
          </div>
          <div class="timeline" id="tl-${p.id.replace('#','')}">
            ${p.status === 'Cancelado'
              ? '<div class="tl-cancelado-msg">Este pedido foi cancelado.</div>'
              : timeline}
          </div>
        </div>

      </div>`;
  },

  /** Atualiza o contador de resultados no rodapé */
  renderRodape(el, total, filtrado) {
    el.textContent = `Mostrando ${filtrado} de ${total} pedidos`;
  }
};
