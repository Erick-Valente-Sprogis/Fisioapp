/* ============================================================
   HOME.JS — Tela home do paciente
   ============================================================ */

function renderHome() {
  if (!state.currentUser) return;

  const now    = new Date();
  const days   = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  document.getElementById('home-date').textContent =
    `${days[now.getDay()]}, ${now.getDate()} de ${months[now.getMonth()]} de ${now.getFullYear()}`;

  const hour  = now.getHours();
  const greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  document.getElementById('home-greeting').textContent =
    `${greet}, ${state.currentUser.name.split(' ')[0]}! 👋`;

  const colors = [
    'linear-gradient(135deg,#0B5E5E,#3ED8C8)',
    'linear-gradient(135deg,#3D5A80,#7EAEF4)',
    'linear-gradient(135deg,#6B2D8B,#CC88FF)',
    'linear-gradient(135deg,#1A7A4A,#4ECDC4)',
  ];

  const grid = document.getElementById('daily-exercises-grid');
  grid.innerHTML = DAILY_EXERCISES.map((ex, i) => `
    <div class="daily-ex-card" onclick="openVideoExternal('${ex.video}')">
      <div class="daily-ex-bg" style="background:${colors[i % colors.length]}">
        <div style="font-size:2.2rem;">${ex.emoji}</div>
        <div class="daily-ex-name">${ex.name}</div>
      </div>
      <div class="play-btn-overlay">
        <div style="width:48px;height:48px;background:rgba(255,255,255,.9);border-radius:50%;
                    display:flex;align-items:center;justify-content:center;">
          <svg width="18" height="18" fill="var(--primary)" viewBox="0 0 24 24">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </div>
      </div>
    </div>`).join('');
}

/** Abre o vídeo em nova aba (fora do app) */
function openVideoExternal(url) {
  window.open(url, '_blank');
}
