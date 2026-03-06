/* ============================================================
   AUTH.JS — Login, logout e recuperação de senha
   ============================================================ */

function doLogin() {
  const userInput = document.getElementById('login-user').value.trim();
  const pw        = document.getElementById('login-pw').value;

  document.getElementById('login-user-err').textContent = '';
  document.getElementById('login-pw-err').textContent   = '';

  let valid = true;
  if (!userInput) { document.getElementById('login-user-err').textContent = 'Campo obrigatório.'; valid = false; }
  if (!pw)        { document.getElementById('login-pw-err').textContent   = 'Campo obrigatório.'; valid = false; }
  if (!valid) return;

  const users = getUsers();
  const user  = users.find(u =>
    (u.email.toLowerCase() === userInput.toLowerCase() ||
     u.name.toLowerCase()  === userInput.toLowerCase()) &&
    u.password === pw
  );

  if (!user) {
    document.getElementById('login-pw-err').textContent = 'Credenciais inválidas.';
    return;
  }

  state.currentUser = user;
  state.history     = [];

  if (user.role === 'adm') goTo('screen-patients');
  else                     goTo('screen-home');
}

function doLogout() {
  state.currentUser = null;
  state.history     = [];

  document.getElementById('login-user').value = '';
  document.getElementById('login-pw').value   = '';

  goTo('screen-login', false);
}

function showForgot() {
  document.getElementById('modal-forgot').classList.remove('hidden');
}

function sendForgotPw() {
  const email = document.getElementById('forgot-email').value.trim();
  if (!email) { showToast('Digite um email válido.'); return; }
  closeModal('modal-forgot');
  showToast('Email de recuperação enviado!');
}
