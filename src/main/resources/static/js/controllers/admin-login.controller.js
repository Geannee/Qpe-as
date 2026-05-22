// ── ADMIN LOGIN CONTROLLER ────────────────────────────────────────────────────

const AdminLoginController = {

  CREDENCIAIS: {
    email: 'admin@queropecas.com',
    senha: 'queropecas'
  },

  // ── LOGIN ──────────────────────────────────────────────────────────────────

  handleLogin(e) {
    e.preventDefault();
    this._limparErros('error-msg');

    const email = document.getElementById('admin-email');
    const senha = document.getElementById('admin-senha');
    const btn   = document.getElementById('btn-entrar');

    let valido = true;
    if (!email.value.trim()) { email.classList.add('error'); valido = false; }
    if (!senha.value.trim()) { senha.classList.add('error'); valido = false; }

    if (!valido) {
      this._mostrarErro('error-msg', 'Preencha todos os campos para continuar.');
      return;
    }

    if (
      email.value.trim().toLowerCase() !== this.CREDENCIAIS.email ||
      senha.value !== this.CREDENCIAIS.senha
    ) {
      email.classList.add('error');
      senha.classList.add('error');
      this._mostrarErro('error-msg', 'E-mail ou senha incorretos. Tente novamente.');
      return;
    }

    btn.disabled    = true;
    btn.textContent = 'Entrando...';

    setTimeout(() => {
      sessionStorage.setItem('qp_admin', 'true');
      sessionStorage.setItem('qp_usuario', email.value.trim());
      window.location.href = 'admin-veiculo.html';
    }, 700);
  },

  // ── REDEFINIÇÃO DE SENHA ───────────────────────────────────────────────────

  handleReset(e) {
    e.preventDefault();
    this._limparErros('reset-error');
    document.getElementById('reset-success').style.display = 'none';

    const email = document.getElementById('reset-email');
    const btn   = document.getElementById('btn-reset');

    if (!email.value.trim()) {
      email.classList.add('error');
      this._mostrarErro('reset-error', 'Informe o e-mail do administrador.');
      return;
    }

    btn.disabled    = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {
      document.getElementById('reset-success').style.display = 'block';
      email.value     = '';
      btn.disabled    = false;
      btn.textContent = 'Enviar link de redefinição →';
    }, 1200);
  },

  // ── NAVEGAÇÃO ENTRE VIEWS ──────────────────────────────────────────────────

  mostrarReset(e) {
    e.preventDefault();
    document.getElementById('view-login').style.display = 'none';
    document.getElementById('view-reset').style.display = 'block';
    document.getElementById('reset-email').focus();
  },

  mostrarLogin(e) {
    e.preventDefault();
    document.getElementById('view-reset').style.display = 'none';
    document.getElementById('view-login').style.display = 'block';
    document.getElementById('admin-email').focus();
  },

  // ── TOGGLE SENHA ───────────────────────────────────────────────────────────

  toggleSenha() {
    const input = document.getElementById('admin-senha');
    const btn   = document.querySelector('.btn-toggle-pw');
    const svgEye     = '<span class="icon icon-18"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>';
    const svgEyeSlash = '<span class="icon icon-18"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg></span>';
    if (input.type === 'password') {
      input.type   = 'text';
      btn.innerHTML = svgEyeSlash;
    } else {
      input.type   = 'password';
      btn.innerHTML = svgEye;
    }
  },

  // ── HELPERS ────────────────────────────────────────────────────────────────

  _mostrarErro(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.style.display = 'block';
  },

  _limparErros(errorId) {
    document.querySelectorAll('.field-input').forEach(i => i.classList.remove('error'));
    const el = document.getElementById(errorId);
    if (el) el.style.display = 'none';
  },

  _init() {
    document.getElementById('admin-email')
      ?.addEventListener('input', () => {
        document.getElementById('admin-email').classList.remove('error');
        document.getElementById('error-msg').style.display = 'none';
      });
    document.getElementById('admin-senha')
      ?.addEventListener('input', () => {
        document.getElementById('admin-senha').classList.remove('error');
        document.getElementById('error-msg').style.display = 'none';
      });
    document.getElementById('reset-email')
      ?.addEventListener('input', () => {
        document.getElementById('reset-email').classList.remove('error');
        document.getElementById('reset-error').style.display = 'none';
      });
  }
};

AdminLoginController._init();
