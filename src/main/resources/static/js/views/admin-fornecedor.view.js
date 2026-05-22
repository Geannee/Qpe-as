// ── ADMIN FORNECEDOR VIEW ───────────────────────────────────────────────────

const AdminFornecedorView = {

  showToast(msg, tipo = 'success') {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className   = `toast toast-${tipo} show`;
    clearTimeout(this._timer);
    this._timer = setTimeout(() => { el.className = 'toast'; }, 3500);
  },

  marcarErro(id) {
    document.getElementById(id)?.classList.add('error');
  },

  setModoEdicao(ativo) {
    const btn   = document.getElementById('btn-submit');
    const titulo = document.getElementById('form-titulo');
    if (btn)    btn.textContent    = ativo ? 'Salvar Alterações →' : 'Cadastrar Fornecedor →';
    if (titulo) titulo.textContent = ativo ? 'Editar Fornecedor'   : 'Cadastro de Fornecedor';
  },

  renderFornecedores(lista) {
    const tbody = document.getElementById('tbody-fornecedores');
    const count = document.getElementById('count-fornecedores');
    if (!tbody) return;

    if (count) count.textContent = `${lista.length} registro${lista.length !== 1 ? 's' : ''}`;

    if (!lista.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-row">Nenhum fornecedor cadastrado.</td></tr>';
      return;
    }

    tbody.innerHTML = lista.map(f => `
      <tr>
        <td style="font-weight:600">${f.razaoSocial}</td>
        <td style="font-family:monospace;font-size:12px">${f.cnpj}</td>
        <td>${f.telefone}</td>
        <td>${f.email}</td>
        <td class="td-acoes">
          <button class="btn-editar"  onclick="AdminFornecedorController.editarFornecedor(${f.id})">Editar</button>
          <button class="btn-excluir" onclick="AdminFornecedorController.excluirFornecedor(${f.id})">Excluir</button>
        </td>
      </tr>
    `).join('');
  }
};
