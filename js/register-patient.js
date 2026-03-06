/* ============================================================
   REGISTER-PATIENT.JS — Cadastro de novos pacientes (ADM)
   ============================================================ */

/** Aplica máscara de CPF enquanto o usuário digita */
function maskCPF(input) {
  let v = input.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);

  if      (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
  else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
  else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/, '$1.$2');

  input.value = v;
}

/** Gera senha aleatória de 8 caracteres */
function genPassword() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

/** Valida e cadastra um novo paciente */
function registerPatient() {
  const name   = document.getElementById('rp-name').value.trim();
  const email  = document.getElementById('rp-email').value.trim();
  const cpf    = document.getElementById('rp-cpf').value.trim();
  const weight = document.getElementById('rp-weight').value;
  const height = document.getElementById('rp-height').value;

  // Limpa erros anteriores
  ['rp-name-err', 'rp-email-err', 'rp-cpf-err', 'rp-weight-err', 'rp-height-err']
    .forEach(id => { document.getElementById(id).textContent = ''; });

  let valid = true;

  if (!name || /[0-9!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/.test(name)) {
    document.getElementById('rp-name-err').textContent = 'Nome inválido (sem números ou caracteres especiais).';
    valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('rp-email-err').textContent = 'Email inválido.';
    valid = false;
  }
  if (!cpf || cpf.replace(/\D/g, '').length !== 11) {
    document.getElementById('rp-cpf-err').textContent = 'CPF inválido (11 dígitos).';
    valid = false;
  }
  if (!weight || isNaN(weight) || +weight <= 0) {
    document.getElementById('rp-weight-err').textContent = 'Peso inválido.';
    valid = false;
  }
  if (!height || isNaN(height) || +height <= 0) {
    document.getElementById('rp-height-err').textContent = 'Altura inválida.';
    valid = false;
  }
  if (!valid) return;

  const users = getUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    document.getElementById('rp-email-err').textContent = 'Email já cadastrado.';
    return;
  }

  const pw = genPassword();
  users.push({
    id:        'p' + Date.now(),
    role:      'patient',
    name, email, cpf,
    weight:    +weight,
    height:    +height,
    age:       null,
    phone:     '',
    address:   '',
    password:  pw,
    createdAt: Date.now(),
  });
  saveUsers(users);

  // Limpa o formulário
  ['rp-name', 'rp-email', 'rp-cpf', 'rp-weight', 'rp-height']
    .forEach(id => { document.getElementById(id).value = ''; });

  state.selectedPatients = [];
  showToast(`Paciente cadastrado! Senha gerada: ${pw}`);
  goTo('screen-patients');
}
