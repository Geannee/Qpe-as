// ── ADMIN FORNECEDOR CONTROLLER ─────────────────────────────────────────────

const AdminFornecedorController = {

  _campos:     ['f-razao-social', 'f-cnpj', 'f-telefone', 'f-email'],
  _editandoId: null,

  init() {
    document.getElementById('form-fornecedor')
      ?.addEventListener('submit', e => { e.preventDefault(); this.submeter(); });

    document.getElementById('f-cnpj')
      ?.addEventListener('input', function() { Masks.cnpj(this); });
    document.getElementById('f-telefone')
      ?.addEventListener('input', function() { Masks.telefone(this); });

    this._campos.forEach(id => {
      document.getElementById(id)?.addEventListener('input', () =>
        document.getElementById(id)?.classList.remove('error')
      );
    });

    AdminFornecedorView.renderFornecedores(AdminFornecedorModel.getFornecedores());
  },

  submeter() {
    const get = id => document.getElementById(id)?.value.trim() || '';

    const dados = {
      razaoSocial: get('f-razao-social'),
      cnpj:        get('f-cnpj'),
      telefone:    get('f-telefone'),
      email:       get('f-email')
    };

    const erros = this._validar(dados);
    if (erros.length) {
      erros.forEach(id => AdminFornecedorView.marcarErro(id));
      AdminFornecedorView.showToast('Preencha todos os campos.', 'error');
      return;
    }

    if (AdminFornecedorModel.cnpjExiste(dados.cnpj, this._editandoId)) {
      AdminFornecedorView.marcarErro('f-cnpj');
      AdminFornecedorView.showToast('Este CNPJ já está cadastrado.', 'error');
      return;
    }

    if (this._editandoId !== null) {
      AdminFornecedorModel.atualizarFornecedor(this._editandoId, dados);
      AdminFornecedorView.showToast('Fornecedor atualizado!', 'success');
    } else {
      AdminFornecedorModel.incluirFornecedor(dados);
      AdminFornecedorView.showToast('Fornecedor cadastrado!', 'success');
    }

    this.limpar();
    AdminFornecedorView.renderFornecedores(AdminFornecedorModel.getFornecedores());
  },

  editarFornecedor(id) {
    const f = AdminFornecedorModel.getFornecedores().find(x => x.id === id);
    if (!f) return;
    this._editandoId = id;

    document.getElementById('f-razao-social').value = f.razaoSocial;
    document.getElementById('f-cnpj').value         = f.cnpj;
    document.getElementById('f-telefone').value     = f.telefone;
    document.getElementById('f-email').value        = f.email;

    AdminFornecedorView.setModoEdicao(true);
    document.getElementById('form-fornecedor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  excluirFornecedor(id) {
    if (!confirm('Deseja excluir este fornecedor?')) return;
    AdminFornecedorModel.excluirFornecedor(id);
    AdminFornecedorView.showToast('Fornecedor excluído.', 'success');
    AdminFornecedorView.renderFornecedores(AdminFornecedorModel.getFornecedores());
  },

  limpar() {
    this._editandoId = null;
    this._campos.forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.value = ''; el.classList.remove('error'); }
    });
    AdminFornecedorView.setModoEdicao(false);
  },

  _validar(d) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const erros   = [];
    if (!d.razaoSocial)                                      erros.push('f-razao-social');
    if (!d.cnpj || d.cnpj.replace(/\D/g, '').length !== 14) erros.push('f-cnpj');
    if (!d.telefone)                                         erros.push('f-telefone');
    if (!d.email || !emailRe.test(d.email))                  erros.push('f-email');
    return erros;
  }
};

AdminFornecedorController.init();
