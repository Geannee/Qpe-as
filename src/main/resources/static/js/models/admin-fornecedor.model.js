// ── ADMIN FORNECEDOR MODEL ──────────────────────────────────────────────────

const AdminFornecedorModel = {

  _key: 'qp_fornecedores',

  getFornecedores() {
    return JSON.parse(localStorage.getItem(this._key) || '[]');
  },

  _salvar(lista) {
    localStorage.setItem(this._key, JSON.stringify(lista));
  },

  incluirFornecedor(dados) {
    const lista = this.getFornecedores();
    lista.push({ ...dados, id: Date.now() });
    this._salvar(lista);
  },

  atualizarFornecedor(id, dados) {
    const lista = this.getFornecedores().map(f => f.id === id ? { ...dados, id } : f);
    this._salvar(lista);
  },

  excluirFornecedor(id) {
    this._salvar(this.getFornecedores().filter(f => f.id !== id));
  },

  cnpjExiste(cnpj, ignorarId = null) {
    const raw = cnpj.replace(/\D/g, '');
    return this.getFornecedores().some(f => f.id !== ignorarId && f.cnpj.replace(/\D/g, '') === raw);
  }
};
