// ── CADASTRO CONTROLLER ───────────────────────────────────────────────────────
// Orquestra o formulário de criação de conta
// ─────────────────────────────────────────────────────────────────────────────

const CadastroController = {

  _campos: [
    'cnpj', 'razao', 'nome-fantasia',
    'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'estado',
    'responsavel', 'telefone', 'email', 'senha', 'confirma-senha'
  ],

  init() {
    Modal.init();
  },

  toggleSenha(id, btn) {
    const input = document.getElementById(id);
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

  async enviarCadastro(e) {
    e.preventDefault();
    const errorEl = document.getElementById('cad-error');
    const btn     = document.getElementById('btn-criar');

    this._campos.forEach(id => document.getElementById(id)?.classList.remove('error'));
    errorEl.style.display = 'none';

    let valido = true;
    this._campos.forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.value.trim()) { el.classList.add('error'); valido = false; }
    });

    if (!valido) {
      errorEl.textContent = 'Preencha todos os campos obrigatórios.';
      errorEl.style.display = 'block';
      errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const senha    = document.getElementById('senha').value;
    const confirma = document.getElementById('confirma-senha').value;

    if (senha.length < 8) {
      document.getElementById('senha').classList.add('error');
      errorEl.textContent = 'A senha deve ter no mínimo 8 caracteres.';
      errorEl.style.display = 'block';
      return;
    }

    if (senha !== confirma) {
      document.getElementById('confirma-senha').classList.add('error');
      errorEl.textContent = 'As senhas não coincidem.';
      errorEl.style.display = 'block';
      return;
    }

    if (!document.getElementById('termos').checked) {
      errorEl.textContent = 'Você precisa aceitar os Termos de Uso e a Política de Privacidade.';
      errorEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Criando conta...';

    const payload = {
      cnpj: document.getElementById('cnpj').value.trim(), // ← corrigido: era 'ccnpj'
      razaoSocial: document.getElementById('razao').value.trim(),
      nomeFantasia: document.getElementById('nome-fantasia').value.trim(),
      representanteLegal: document.getElementById('responsavel').value.trim(),
      senha: senha,
      email: document.getElementById('email').value.trim(),

      endereco: {
        cep: document.getElementById('cep').value.replace(/\D/g, ''),
        logradouro: document.getElementById('logradouro').value.trim(),
        numero: parseInt(document.getElementById('numero').value.replace(/\D/g, ''), 10),
        bairro: document.getElementById('bairro').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
        estado: document.getElementById('estado').value.trim()
      },

      telefone: [
        {
          telefone: document.getElementById('telefone').value.replace(/\D/g, ''),
          tipo: 'CELULAR'
        }
      ]
    };

    try {
      const response = await fetch('http://localhost:8080/usuarios/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const text = await response.text(); // ← lê o body UMA só vez
        console.error('Erro do servidor:', text);
        let message = text;
        try {
          const json = JSON.parse(text);
          message = json.message || JSON.stringify(json);
        } catch {}
        throw new Error(message);
      }

      btn.textContent = 'Conta criada com sucesso!';
      Modal.abrir();

    } catch (error) {
      console.error('Erro no Fetch:', error);
      errorEl.textContent = error.message;
      errorEl.style.display = 'block';
      errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

      btn.textContent = 'Criar minha conta →';
      btn.disabled = false;
    }
  }
};

function enviarCadastro(e)    { CadastroController.enviarCadastro(e); }
function toggleSenha(id, btn) { CadastroController.toggleSenha(id, btn); }

CadastroController.init();