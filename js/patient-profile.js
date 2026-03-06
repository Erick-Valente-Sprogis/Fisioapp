/* ============================================================
   PATIENT-PROFILE.JS — Perfil e edição de paciente (ADM)
   ============================================================ */

// ---- TELA: PERFIL DO PACIENTE (ADM) ----
function renderPatientProfile() {
  const id    = state.editingPatientId;
  const users = getUsers();
  const p     = users.find(u => u.id === id);
  if (!p) return;

  const initials = p.name.split(' ').map(w => w[0]).slice(0, 2).join('');
  document.getElementById('pp-avatar').textContent = initials;
  document.getElementById('pp-name').textContent   = p.name;
  document.getElementById('pp-sub').textContent    = p.email;
}

/** Redireciona para o calendário mantendo o paciente selecionado */
function goToExercisesFromProfile() {
  state.selectedPatients = [state.editingPatientId];
  state.selectedDates    = [];
  state.exercisesByDay   = {};
  state.exDayIndex       = 0;
  goTo('screen-calendar');
}

// ---- TELA: EDITAR PACIENTE (ADM) ----
function loadEditPatientForm() {
  const id    = state.editingPatientId;
  const users = getUsers();
  const p     = users.find(u => u.id === id);
  if (!p) return;

  document.getElementById('ep-name').value    = p.name    || '';
  document.getElementById('ep-email').value   = p.email   || '';
  document.getElementById('ep-cpf').value     = p.cpf     || '';
  document.getElementById('ep-pw').value      = '';
  document.getElementById('ep-age').value     = p.age     || '';
  document.getElementById('ep-weight').value  = p.weight  || '';
  document.getElementById('ep-height').value  = p.height  || '';
  document.getElementById('ep-phone').value   = p.phone   || '';
  document.getElementById('ep-address').value = p.address || '';
}

function saveEditPatient() {
  const name  = document.getElementById('ep-name').value.trim();
  const email = document.getElementById('ep-email').value.trim();
  const cpf   = document.getElementById('ep-cpf').value.trim();

  ['ep-name-err', 'ep-email-err', 'ep-cpf-err']
    .forEach(id => { document.getElementById(id).textContent = ''; });

  let valid = true;

  if (!name || /[0-9!@#$%^&*()_+=\[\]{};':"\\|,.<>\/?]/.test(name)) {
    document.getElementById('ep-name-err').textContent = 'Nome inválido.'; valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('ep-email-err').textContent = 'Email inválido.'; valid = false;
  }
  if (!cpf || cpf.replace(/\D/g, '').length !== 11) {
    document.getElementById('ep-cpf-err').textContent = 'CPF inválido.'; valid = false;
  }
  if (!valid) return;

  const users = getUsers();
  const idx   = users.findIndex(u => u.id === state.editingPatientId);
  if (idx < 0) return;

  users[idx].name    = name;
  users[idx].email   = email;
  users[idx].cpf     = cpf;
  users[idx].age     = +document.getElementById('ep-age').value    || users[idx].age;
  users[idx].weight  = +document.getElementById('ep-weight').value || users[idx].weight;
  users[idx].height  = +document.getElementById('ep-height').value || users[idx].height;
  users[idx].phone   = document.getElementById('ep-phone').value.trim();
  users[idx].address = document.getElementById('ep-address').value.trim();

  const pw = document.getElementById('ep-pw').value;
  if (pw) users[idx].password = pw;

  saveUsers(users);

  // Atualiza sessão se for o mesmo usuário logado
  if (state.currentUser && state.currentUser.id === users[idx].id) {
    state.currentUser = users[idx];
  }

  state.selectedPatients = [];
  showToast('Paciente atualizado!');
  goTo('screen-patients');
}
