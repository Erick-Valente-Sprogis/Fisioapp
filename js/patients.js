/* ============================================================
   PATIENTS.JS — Tela de lista de pacientes (ADM)
   ============================================================ */

function renderPatients() {
  const allUsers = getUsers();
  const patients = allUsers.filter(u => u.role === 'patient');

  const search = (document.getElementById('patient-search') || { value: '' }).value.toLowerCase();
  const sort   = (document.getElementById('patient-sort')   || { value: 'az' }).value;

  let filtered = patients.filter(p => p.name.toLowerCase().includes(search));

  if      (sort === 'az')     filtered.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'za')     filtered.sort((a, b) => b.name.localeCompare(a.name));
  else if (sort === 'newest') filtered.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  else if (sort === 'oldest') filtered.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

  const grid = document.getElementById('patients-grid');
  if (!grid) return;

  grid.innerHTML = filtered.map(p => {
    const sel      = state.selectedPatients.includes(p.id);
    const initials = p.name.split(' ').map(w => w[0]).slice(0, 2).join('');
    return `
      <div class="patient-card ${sel ? 'selected' : ''}" onclick="toggleSelectPatient('${p.id}')">
        ${sel ? `
          <div class="selected-badge">
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>` : ''}
        <div class="patient-avatar">${initials}</div>
        <div class="patient-name">${p.name}</div>
      </div>`;
  }).join('');

  const nextBtn = document.getElementById('btn-next-patients');
  if (nextBtn) {
    const count = state.selectedPatients.length;
    nextBtn.classList.toggle('visible', count > 0);
    nextBtn.textContent = I18N[state.lang].next + (count > 0 ? ` (${count})` : '');
  }
}

function toggleSelectPatient(id) {
  const idx = state.selectedPatients.indexOf(id);
  if (idx >= 0) state.selectedPatients.splice(idx, 1);
  else          state.selectedPatients.push(id);
  renderPatients();
}

function nextFromPatients() {
  if (!state.selectedPatients.length) return;

  state.selectedDates  = [];
  state.exercisesByDay = {};
  state.exDayIndex     = 0;

  if (state.selectedPatients.length === 1) {
    state.editingPatientId = state.selectedPatients[0];
    goTo('screen-patient-profile');
  } else {
    goTo('screen-calendar');
  }
}
