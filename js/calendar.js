/* ============================================================
   CALENDAR.JS — Tela de seleção de dias do calendário (ADM)
   ============================================================ */

function renderCalendar() {
  const y = state.calYear;
  const m = state.calMonth;

  document.getElementById('cal-month-label').textContent = `${getMonthNames()[m]} ${y}`;

  // Primeiro dia do mês (0=Dom … 6=Sáb), ajustado para semana começar na Segunda
  const firstDay    = new Date(y, m, 1).getDay();
  const startOffset = (firstDay === 0) ? 6 : firstDay - 1;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today       = new Date();

  const grid    = document.getElementById('cal-grid');
  const headers = getCalHeaders();

  let html = headers.map(d => `<div class="cal-weekday">${d}</div>`).join('');

  // Células vazias antes do primeiro dia
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  // Dias do mês
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isToday = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
    const isSel   = state.selectedDates.includes(dateStr);

    html += `<div
      class="cal-day${isSel ? ' selected' : ''}${isToday ? ' today' : ''}"
      onclick="toggleCalDay('${dateStr}')"
    >${d}</div>`;
  }

  grid.innerHTML = html;

  renderSelectedDaysChips();

  // Habilita / desabilita botão Próximo
  const nextBtn = document.getElementById('btn-cal-next');
  if (nextBtn) {
    const hasDays = state.selectedDates.length > 0;
    nextBtn.disabled        = !hasDays;
    nextBtn.style.opacity   = hasDays ? '1' : '0.4';
    nextBtn.style.cursor    = hasDays ? 'pointer' : 'not-allowed';
  }
}

function calNav(dir) {
  state.calMonth += dir;
  if (state.calMonth < 0)  { state.calMonth = 11; state.calYear--; }
  if (state.calMonth > 11) { state.calMonth = 0;  state.calYear++; }
  renderCalendar();
}

function toggleCalDay(dateStr) {
  const idx = state.selectedDates.indexOf(dateStr);
  if (idx >= 0) state.selectedDates.splice(idx, 1);
  else          state.selectedDates.push(dateStr);
  state.selectedDates.sort();
  renderCalendar();
}

function renderSelectedDaysChips() {
  const section = document.getElementById('selected-days-section');
  const chips   = document.getElementById('selected-days-chips');
  const lbl     = document.getElementById('sel-days-lbl');
  if (!section) return;

  if (!state.selectedDates.length) { section.style.display = 'none'; return; }

  section.style.display = 'block';
  if (lbl) lbl.textContent = I18N[state.lang].selectedDays;

  const wd = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  chips.innerHTML = state.selectedDates.map(d => {
    const dt = new Date(d + 'T00:00:00');
    return `<div class="day-chip">${wd[dt.getDay()]} ${dt.getDate()}/${dt.getMonth() + 1}</div>`;
  }).join('');
}

function renderSelectedPatientChips() {
  const users     = getUsers();
  const container = document.getElementById('cal-selected-patients');
  if (!container) return;

  const names = state.selectedPatients
    .map(id => users.find(u => u.id === id)?.name || '')
    .filter(Boolean);

  const t = I18N[state.lang];
  container.innerHTML = `
    <div style="font-size:.8rem;color:var(--text2);margin-bottom:6px;">${t.selectedPatients}</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      ${names.map(n => `<div class="day-chip" style="background:var(--primary-light)">${n.split(' ')[0]}</div>`).join('')}
    </div>`;
}
