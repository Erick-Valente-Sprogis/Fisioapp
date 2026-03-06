/* ============================================================
   STATUS.JS — Tela "Meus Status" do paciente (gráfico + cards)
   ============================================================ */

function renderStatus() {
  if (!state.currentUser) return;

  const completions = getCompletions();
  const myComp      = completions[state.currentUser.id] || {};

  // Últimos 7 dias
  const days7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days7.push(d);
  }

  const wd     = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const labels = days7.map(d => wd[d.getDay()]);
  const vals   = days7.map(d => myComp[dateKey(d)]?.completed ? 100 : 0);

  renderActivityChart(labels, vals);

  // Cards de estatísticas
  const allDone  = Object.values(myComp).filter(c => c.completed);
  const totalEx  = allDone.reduce((s, c) => s + (c.exCount || 0), 0);
  const u        = state.currentUser;
  const t        = I18N[state.lang];
  const todayKey = dateKey(new Date());

  const statusCards = [
    { label: t.currentWeight,   val: `${u.weight || '—'} kg`,                                      icon: '⚖️',  color: '#0B5E5E' },
    { label: t.totalExercises,  val: totalEx,                                                       icon: '🏋️', color: '#3D5A80' },
    { label: t.steps,           val: (myComp[todayKey]?.steps    || 0).toLocaleString(),            icon: '👣',  color: '#1A7A4A' },
    { label: t.calories,        val: `${myComp[todayKey]?.calories || 0} kcal`,                    icon: '🔥',  color: '#B05E1A' },
  ];

  const sc = document.getElementById('status-cards');
  sc.innerHTML = statusCards.map(s => `
    <div class="status-card">
      <div class="status-card-icon" style="background:${s.color}20;font-size:1.3rem;">${s.icon}</div>
      <div class="status-card-val">${s.val}</div>
      <div class="status-card-label">${s.label}</div>
    </div>`).join('');
}

function renderActivityChart(labels, vals) {
  const canvas = document.getElementById('activityChart');
  if (!canvas) return;

  const ctx  = canvas.getContext('2d');
  const W    = canvas.offsetWidth || 300;
  const H    = 160;
  const dpr  = window.devicePixelRatio || 1;

  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width  = W + 'px';
  canvas.style.height = H + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const pad    = { l: 30, r: 10, t: 10, b: 30 };
  const chartW = W - pad.l - pad.r;
  const chartH = H - pad.t - pad.b;
  const gap    = chartW / labels.length;
  const barW   = gap * 0.55;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  const textColor = isDark ? '#7AACAC' : '#4A6B6B';
  const gridColor = isDark ? '#1A3636' : '#E0EEEE';

  // Linhas de grade
  ctx.strokeStyle = gridColor;
  ctx.lineWidth   = 1;
  [0, 25, 50, 75, 100].forEach(v => {
    const y = pad.t + chartH * (1 - v / 100);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(pad.l + chartW, y);
    ctx.stroke();
    ctx.fillStyle  = textColor;
    ctx.font       = '10px DM Sans';
    ctx.textAlign  = 'right';
    ctx.fillText(v + '%', pad.l - 4, y + 3);
  });

  // Barras
  labels.forEach((lbl, i) => {
    const x    = pad.l + i * gap + gap / 2 - barW / 2;
    const barH = chartH * (vals[i] / 100);
    const y    = pad.t + chartH - barH;

    const grad = ctx.createLinearGradient(0, y, 0, y + barH);
    grad.addColorStop(0, '#12807F');
    grad.addColorStop(1, '#3ED8C8');
    ctx.fillStyle = vals[i] > 0 ? grad : gridColor;

    const r = 6;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.quadraticCurveTo(x + barW, y,     x + barW, y + r);
    ctx.lineTo(x + barW, y + barH);
    ctx.lineTo(x,        y + barH);
    ctx.lineTo(x,        y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();

    // Rótulo do dia
    ctx.fillStyle = textColor;
    ctx.font      = '11px DM Sans';
    ctx.textAlign = 'center';
    ctx.fillText(lbl, x + barW / 2, pad.t + chartH + 16);
  });
}
