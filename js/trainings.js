/* ============================================================
   TRAININGS.JS — Tela "Meus Treinamentos" do paciente
   ============================================================ */

function renderTrainings() {
  if (!state.currentUser) return;

  const allEx = getExercisesData();
  const myEx  = allEx[state.currentUser.id] || {};

  // Dias que têm pelo menos um exercício, em ordem
  const days = Object.keys(myEx).filter(k => myEx[k] && myEx[k].length > 0).sort();
  state.trainingDays = days;

  // Abre no dia atual ou no mais próximo
  const todayStr = dateKey(new Date());
  let idx = days.indexOf(todayStr);
  if (idx < 0) {
    const future = days.filter(d => d >= todayStr);
    idx = future.length ? days.indexOf(future[0]) : days.length - 1;
  }

  state.trainingDayIndex = Math.max(0, idx);
  renderTrainingDay();
}

function renderTrainingDay() {
  const days = state.trainingDays;

  if (!days.length) {
    document.getElementById('training-day-label').textContent  = '—';
    document.getElementById('training-list').innerHTML         = '';
    document.getElementById('training-empty').style.display    = 'block';
    document.getElementById('btn-done-training').style.display = 'none';
    return;
  }

  state.trainingDayIndex = Math.max(0, Math.min(state.trainingDayIndex, days.length - 1));

  const dateStr = days[state.trainingDayIndex];
  const dt      = new Date(dateStr + 'T00:00:00');
  const wd      = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months  = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  document.getElementById('training-day-label').textContent =
    `${wd[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]}`;

  const allEx  = getExercisesData();
  const exList = (allEx[state.currentUser.id] || {})[dateStr] || [];

  const completions = getCompletions();
  const done        = (completions[state.currentUser.id] || {})[dateStr]?.completed || false;

  const empty   = document.getElementById('training-empty');
  const doneBtn = document.getElementById('btn-done-training');

  if (!exList.length) {
    document.getElementById('training-list').innerHTML = '';
    empty.style.display   = 'block';
    doneBtn.style.display = 'none';
    return;
  }

  empty.style.display   = 'none';
  doneBtn.style.display = 'block';

  document.getElementById('training-list').innerHTML = exList.map(ex => `
    <div class="training-item" onclick="openExerciseVideo(${ex.id})">
      <div class="training-check ${done ? 'done' : ''}">
        ${done ? `<svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>` : ''}
      </div>
      <div class="exercise-icon"
           style="width:38px;height:38px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;
                  justify-content:center;background:linear-gradient(135deg,${ex.color || 'var(--primary)'},var(--accent))">
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#fff" stroke-width="2">
          <path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>
        </svg>
      </div>
      <div class="exercise-info">
        <div class="exercise-name">${ex.name}</div>
        <div class="exercise-desc">${ex.desc || ''}</div>
      </div>
      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="var(--text3)" stroke-width="2">
        <polygon points="5 3 19 12 5 21 5 3" fill="var(--text3)"/>
      </svg>
    </div>`).join('');
}

function trainingDayNav(dir) {
  state.trainingDayIndex += dir;
  state.trainingDayIndex = Math.max(0, Math.min(state.trainingDayIndex, state.trainingDays.length - 1));
  renderTrainingDay();
}

// ---- MODAL DE VÍDEO ----
function openExerciseVideo(exId) {
  const ex = EXERCISES_DB.find(e => e.id === exId);
  if (!ex) return;

  document.getElementById('video-title').textContent = ex.name;
  document.getElementById('video-desc').textContent  = ex.desc;
  document.getElementById('video-iframe').src        = ex.video + '?autoplay=1';
  document.getElementById('modal-video').classList.remove('hidden');
}

function closeVideoModal() {
  document.getElementById('video-iframe').src = '';
  closeModal('modal-video');
}

// ---- CONCLUIR TREINO ----
function markTrainingDone() {
  const days = state.trainingDays;
  if (!days.length) return;

  const dateStr    = days[state.trainingDayIndex];
  const completions = getCompletions();

  if (!completions[state.currentUser.id]) completions[state.currentUser.id] = {};

  const existing = completions[state.currentUser.id][dateStr] || {};
  completions[state.currentUser.id][dateStr] = {
    completed: true,
    steps:     existing.steps    || Math.floor(Math.random() * 4000 + 2000),
    calories:  existing.calories || Math.floor(Math.random() * 300  + 100),
    exCount:   (getExercisesData()[state.currentUser.id] || {})[dateStr]?.length || 0,
    timestamp: Date.now(),
  };

  saveCompletions(completions);
  showToast('Treino concluído! 🎉');
  renderTrainingDay();
}
