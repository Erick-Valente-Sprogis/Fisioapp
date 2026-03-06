/* ============================================================
   EXERCISES.JS — Tela de cadastro de exercícios por dia (ADM)
   ============================================================ */

function renderExerciseScreen() {
  // Chips dos pacientes selecionados
  const users     = getUsers();
  const container = document.getElementById('ex-patients-chips');
  if (container) {
    container.innerHTML = state.selectedPatients.map(id => {
      const u = users.find(x => x.id === id);
      return u ? `<div class="day-chip" style="background:var(--primary-light)">${u.name.split(' ')[0]}</div>` : '';
    }).join('');
  }

  // Carrega exercícios já salvos no storage para cada dia selecionado
  const allEx     = getExercisesData();
  const refPid    = state.selectedPatients[0];
  const savedData = refPid ? (allEx[refPid] || {}) : {};

  state.selectedDates.forEach(d => {
    if (!state.exercisesByDay[d]) {
      state.exercisesByDay[d] = savedData[d] ? [...savedData[d]] : [];
    }
  });

  state.exDayIndex = 0;
  renderExerciseDay();
}

function renderExerciseDay() {
  const days = state.selectedDates;
  if (!days.length) return;

  state.exDayIndex = Math.max(0, Math.min(state.exDayIndex, days.length - 1));

  const dateStr = days[state.exDayIndex];
  const dt      = new Date(dateStr + 'T00:00:00');
  const wd      = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months  = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  document.getElementById('ex-day-label').textContent =
    `${wd[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]}`;

  const exList    = state.exercisesByDay[dateStr] || [];
  const container = document.getElementById('exercise-day-list');

  container.innerHTML = exList.map((ex, i) => `
    <div class="exercise-item">
      <div class="exercise-icon" style="background:linear-gradient(135deg,${ex.color || 'var(--primary)'},var(--accent))">
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
          <path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>
        </svg>
      </div>
      <div class="exercise-info">
        <div class="exercise-name">${ex.name}</div>
        <div class="exercise-desc">${ex.desc || ''}</div>
      </div>
      <button class="exercise-remove" onclick="removeExercise('${dateStr}', ${i})">
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#FF6E6E" stroke-width="2.5">
          <path d="M18 6 6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>`).join('');
}

function exDayNav(dir) {
  state.exDayIndex += dir;
  state.exDayIndex = Math.max(0, Math.min(state.exDayIndex, state.selectedDates.length - 1));
  renderExerciseDay();
}

function removeExercise(dateStr, idx) {
  state.exercisesByDay[dateStr].splice(idx, 1);
  renderExerciseDay();
}

// ---- MODAL: LISTA DE EXERCÍCIOS ----
function openAddExercise() {
  const list = document.getElementById('exercise-options-list');
  list.innerHTML = EXERCISES_DB.map(ex => `
    <div class="exercise-option" onclick="selectExercisePick(${ex.id})">
      <div class="exercise-option-icon" style="background:linear-gradient(135deg,${ex.color},var(--accent))">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
          <path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>
        </svg>
      </div>
      <div>
        <div style="font-weight:600;font-size:.9rem;">${ex.name}</div>
        <div style="font-size:.77rem;color:var(--text2)">${ex.desc}</div>
      </div>
    </div>`).join('');

  document.getElementById('modal-exercise-picker').classList.remove('hidden');
}

function selectExercisePick(exId) {
  state.pendingExercise = EXERCISES_DB.find(e => e.id === exId);

  document.getElementById('confirm-exercise-preview').innerHTML = `
    <div class="exercise-item" style="margin:0">
      <div class="exercise-icon" style="background:linear-gradient(135deg,${state.pendingExercise.color},var(--accent))">
        <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
          <path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>
        </svg>
      </div>
      <div class="exercise-info">
        <div class="exercise-name">${state.pendingExercise.name}</div>
        <div class="exercise-desc">${state.pendingExercise.desc}</div>
      </div>
    </div>`;

  closeModal('modal-exercise-picker');
  document.getElementById('modal-exercise-confirm').classList.remove('hidden');
}

function backToExercisePicker() {
  closeModal('modal-exercise-confirm');
  openAddExercise();
}

function confirmAddExercise() {
  if (!state.pendingExercise) return;

  const dateStr = state.selectedDates[state.exDayIndex];
  if (!state.exercisesByDay[dateStr]) state.exercisesByDay[dateStr] = [];
  state.exercisesByDay[dateStr].push(state.pendingExercise);

  state.pendingExercise = null;
  closeModal('modal-exercise-confirm');
  renderExerciseDay();
}

// ---- SALVAR EXERCÍCIOS ----
function saveExercises() {
  const allEx = getExercisesData();

  state.selectedPatients.forEach(pid => {
    if (!allEx[pid]) allEx[pid] = {};
    Object.assign(allEx[pid], state.exercisesByDay);
  });

  storeExercisesData(allEx);

  // Reseta o fluxo
  state.selectedPatients = [];
  state.selectedDates    = [];
  state.exercisesByDay   = {};
  state.exDayIndex       = 0;

  showToast('Exercícios salvos com sucesso!');
  goTo('screen-patients');
}
