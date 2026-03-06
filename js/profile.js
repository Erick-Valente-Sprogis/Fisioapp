/* ============================================================
   PROFILE.JS — Telas "Meu Perfil" e "Editar Perfil" do paciente
   ============================================================ */

// ---- VISUALIZAR PERFIL ----
function renderMyProfile() {
  if (!state.currentUser) return;
  const u = state.currentUser;

  const initials = u.name.split(' ').map(w => w[0]).slice(0, 2).join('');
  document.getElementById('myp-avatar').textContent = initials;
  document.getElementById('myp-name').textContent   = u.name;

  document.getElementById('myp-stats').innerHTML = `
    <div class="stat-pill">
      <div class="stat-pill-val">${u.weight || '—'}</div>
      <div class="stat-pill-label">kg</div>
    </div>
    <div class="stat-pill">
      <div class="stat-pill-val">${u.height ? Math.round(u.height * 100) + 'cm' : '—'}</div>
      <div class="stat-pill-label">altura</div>
    </div>
    <div class="stat-pill">
      <div class="stat-pill-val">${u.age || '—'}</div>
      <div class="stat-pill-label">anos</div>
    </div>`;

  const t = I18N[state.lang];
  const rows = [
    { icon: '✉️', label: 'Email',        val: u.email        || '—' },
    { icon: '📋', label: 'CPF',          val: u.cpf          || '—' },
    { icon: '📞', label: t.phone,        val: u.phone        || '—' },
    { icon: '📍', label: t.address,      val: u.address      || '—' },
  ];

  document.getElementById('myp-info-rows').innerHTML = rows.map(r => `
    <div class="info-row">
      <span class="info-icon">${r.icon}</span>
      <span class="info-label">${r.label}</span>
      <span class="info-value">${r.val}</span>
    </div>`).join('');
}

// ---- EDITAR PERFIL (apenas telefone e logradouro) ----
function loadMyProfileForm() {
  const u = state.currentUser;
  if (!u) return;
  document.getElementById('emp-phone').value   = u.phone   || '';
  document.getElementById('emp-address').value = u.address || '';
}

function saveMyProfile() {
  const phone   = document.getElementById('emp-phone').value.trim();
  const address = document.getElementById('emp-address').value.trim();

  const users = getUsers();
  const idx   = users.findIndex(u => u.id === state.currentUser.id);
  if (idx < 0) return;

  users[idx].phone   = phone;
  users[idx].address = address;
  saveUsers(users);

  state.currentUser = users[idx];
  showToast('Perfil atualizado!');
  goTo('screen-profile');
}
