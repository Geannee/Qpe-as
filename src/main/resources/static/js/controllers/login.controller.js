// ── LOGIN CONTROLLER ──────────────────────────────────────────────────────────

const LoginController = {

  selectProfile(card) {
    document.querySelectorAll('.profile-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  },

  togglePassword() {
    const input = document.getElementById('senha');
    const btn   = document.querySelector('.btn-toggle-pw');
    const svgEye     = '<span class="icon icon-18"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>';
    const svgEyeSlash = '<span class="icon icon-18"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="18" height="18"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg></span>';
    if (input.type === 'password') {
      input.type    = 'text';
      btn.innerHTML = svgEyeSlash;
    } else {
      input.type    = 'password';
      btn.innerHTML = svgEye;
    }
  },

  showError(msg) {
    const el = document.getElementById('error-msg');
    el.textContent = msg;
    el.style.display = 'block';
  },

  clearErrors() {
    document.getElementById('email').classList.remove('error');
    document.getElementById('senha').classList.remove('error');
    document.getElementById('error-msg').style.display = 'none';
  },

  // Credenciais de teste (frontend) — remover quando o backend estiver em produção
  TESTE: {
    login: 'oficina@teste.com',
    senha: 'teste123'
  },

  async handleLogin(e) {
    e.preventDefault();
    const loginInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const btnEntrar  = document.querySelector('.btn-entrar');

    this.clearErrors();

    if (!loginInput.value.trim() || !senhaInput.value.trim()) {
      this.showError('Preencha todos os campos para continuar.');
      return;
    }

    btnEntrar.disabled    = true;
    btnEntrar.textContent = 'Entrando...';

    // Bypass de teste — funciona sem o backend rodando
    const emailVal = loginInput.value.trim().toLowerCase();
    const senhaVal = senhaInput.value.trim();
    if (emailVal === 'oficina@teste.com' && senhaVal === 'teste123') {
      sessionStorage.setItem('qp_token',   'token-teste');
      sessionStorage.setItem('qp_usuario', 'oficina@teste.com');
      sessionStorage.setItem('qp_nome',    'Oficina Teste');
      sessionStorage.setItem('qp_id',      '1');
      sessionStorage.setItem('qp_perfil',  'Cliente');
      window.location.href = 'dashboard.html';
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/auth/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          login: loginInput.value.trim(),
          senha: senhaInput.value.trim()
        })
      });

      if (!response.ok) throw new Error('Login ou Senha incorretos.');

      const dados = await response.json();
      sessionStorage.setItem('qp_token',   dados.token);
      sessionStorage.setItem('qp_usuario', dados.usuario);
      sessionStorage.setItem('qp_nome',    dados.nomeFantasia);
      sessionStorage.setItem('qp_id',      dados.id);
      sessionStorage.setItem('qp_perfil',  'Cliente');

      window.location.href = 'dashboard.html';

    } catch (error) {
      this.showError(error.message || 'Erro ao conectar com o servidor.');
      btnEntrar.disabled    = false;
      btnEntrar.textContent = 'Entrar';
    }
  },

  init() {
    document.getElementById('email').addEventListener('input', () => this.clearErrors());
    document.getElementById('senha').addEventListener('input', () => this.clearErrors());
  }
};

// Aliases globais para chamadas inline nos HTML
function selectProfile(card) { LoginController.selectProfile(card); }
function togglePassword()     { LoginController.togglePassword(); }
function handleLogin(e)       { LoginController.handleLogin(e); }

LoginController.init();
