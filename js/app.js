/* ============================================================
   APP.JS — Roteamento, tema, i18n, toast, modais, navegação,
            inicialização e seed de dados de demonstração
   ============================================================ */

// ---- ROTEAMENTO ----
function goTo(screenId, pushHistory = true) {
  const prev = state.currentScreen;
  if (pushHistory && prev !== screenId) state.history.push(prev);

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    state.currentScreen = screenId;
  }

  onScreenEnter(screenId);
}

function goBack() {
  if (state.history.length) {
    const prev = state.history.pop();
    goTo(prev, false);
  }
}

function onScreenEnter(id) {
  switch (id) {
    case 'screen-patients':         renderPatients();            break;
    case 'screen-calendar':         renderCalendar();
                                    renderSelectedPatientChips(); break;
    case 'screen-exercises':        renderExerciseScreen();      break;
    case 'screen-patient-profile':  renderPatientProfile();      break;
    case 'screen-edit-patient':     loadEditPatientForm();       break;
    case 'screen-home':             renderHome();                break;
    case 'screen-trainings':        renderTrainings();           break;
    case 'screen-status':           renderStatus();              break;
    case 'screen-profile':          renderMyProfile();           break;
    case 'screen-edit-my-profile':  loadMyProfileForm();         break;
    case 'screen-settings':         applyTheme(); applyLang();   break;
  }
}

// ---- TEMA ----
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
  const tog = document.getElementById('toggle-dark');
  if (tog) tog.checked = state.darkMode;
}

function toggleDarkMode(val) {
  state.darkMode = val;
  applyTheme();
  const s = getSettings(); s.dark = val; saveSettings(s);
}

// ---- INTERNACIONALIZAÇÃO ----
function applyLang() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;

  const set = (id, txt) => { const el = document.getElementById(id); if (el && txt !== undefined) el.textContent = txt; };

  // Login
  set('ls-tagline',    t.tagline);
  set('ls-welcome',    t.welcome);
  set('ls-enter',      t.enterCreds);
  set('ls-label-user', t.nameOrEmail);
  set('ls-label-pw',   t.password);
  set('ls-btn',        t.login);
  set('ls-forgot',     t.forgotPw);

  // Cabeçalhos de tela
  set('hd-patients',     t.patients);
  set('hd-new-patient',  t.registerPatient);
  set('hd-calendar',     t.selectDays);
  set('hd-exercises',    t.exercises);
  set('hd-profile',      t.patientProfile);
  set('hd-edit-patient', t.editPatient);
  set('hd-trainings',    t.trainings);
  set('hd-status',       t.status);
  set('hd-myprofile',    t.profile);
  set('hd-settings',     t.settings);
  set('hd-edit-my',      t.editProfile);

  // Cadastro de paciente
  set('rp-lbl-name',   t.fullName); set('rp-lbl-email', t.email);
  set('rp-lbl-cpf',    t.cpf);      set('rp-lbl-weight', t.weight);
  set('rp-lbl-height', t.height);   set('rp-btn-save',   t.registerPatient);
  set('btn-new-patient', t.newPatient);

  // Edição de paciente
  set('ep-lbl-name',    t.fullName); set('ep-lbl-email',  t.email);
  set('ep-lbl-cpf',     t.cpf);     set('ep-lbl-age',     t.age);
  set('ep-lbl-weight',  t.weight);  set('ep-lbl-height',  t.height);
  set('ep-lbl-phone',   t.phone);   set('ep-lbl-address', t.address);
  set('btn-save-edit',  t.save);

  // Exercícios
  set('btn-add-ex',  t.addExercise);
  set('btn-save-ex', t.apply);

  // Perfil do paciente (ADM)
  set('btn-edit-info', t.editInfo);
  set('btn-reg-ex',    t.regExercises);

  // Home
  set('home-daily-title', t.dailyExercises);

  // Status
  set('status-chart-title', t.activityWeek);
  set('status-today-lbl',   t.today);

  // Configurações
  set('set-dark-label',    t.darkMode);
  set('set-section-lang',  t.language);
  set('set-lang-label',    t.language);
  set('set-logout',        t.logout);

  // Meu Perfil
  set('myp-section-info',    t.myInfo);
  set('btn-edit-my-profile', t.editProfile);
  set('edit-my-note',        t.editMyNote);
  set('emp-lbl-phone',       t.phone);
  set('emp-lbl-address',     t.address);
  set('btn-save-my',         t.save);

  // Modais
  set('modal-ex-title',    t.selectExercise);
  set('modal-confirm-title', t.confirmTitle);
  set('modal-confirm-msg', t.confirmExerciseMsg);
  set('btn-yes',           t.yes);
  set('btn-no',            t.no);
  set('forgot-title',      t.forgotTitle);
  set('forgot-desc',       t.forgotDesc);
  set('btn-send-forgot',   t.send);

  // Treinamentos
  set('training-empty-msg',  t.noTraining);
  set('btn-done-training',   t.doneDay);

  // Botões de idioma
  ['pt', 'en', 'es'].forEach(l => {
    const btn = document.getElementById('lang-' + l);
    if (btn) btn.classList.toggle('active', l === state.lang);
  });

  // Bottom nav labels (múltiplas barras)
  ['', '2', '3', '4'].forEach(s => {
    set(`bn${s}-lbl-home`,    t.home);
    set(`bn${s}-lbl-status`,  'Status');
    set(`bn${s}-lbl-train`,   t.trainings.replace(/^(Meus |My |Mis )/, ''));
    set(`bn${s}-lbl-profile`, t.profile.replace(/^(Meu |My |Mi )/, ''));
  });

  // Top nav links
  ['', '2'].forEach(s => {
    set(`tnl${s}-home`,    t.home);
    set(`tnl${s}-train`,   t.trainings);
    set(`tnl${s}-status`,  t.status);
    set(`tnl${s}-profile`, t.profile);
  });

  // Opções do select de ordenação
  set('opt-az',     t.sortAZ);
  set('opt-za',     t.sortZA);
  set('opt-newest', t.sortNewest);
  set('opt-oldest', t.sortOldest);
}

function setLang(l) {
  state.lang = l;
  const s = getSettings(); s.lang = l; saveSettings(s);
  applyLang();
  showToast(l === 'pt' ? 'Idioma: Português' : l === 'en' ? 'Language: English' : 'Idioma: Español');
}

// ---- TOAST ----
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ---- MODAIS ----
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// ---- NAVEGAÇÃO DO PACIENTE ----
function switchPatientTab(screenId, btnEl) {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  goTo(screenId);
}

// ---- INICIALIZAÇÃO ----
function initData() {
  let users = getUsers();

  if (!users.length) {
    users = [
      {
        id: 'adm1', role: 'adm',
        name: 'Dr. Roberto Alves', email: 'doutor@clinica.com', password: 'admin123',
      },
      {
        id: 'p1', role: 'patient',
        name: 'João Pedro Silva', email: 'joao@email.com', password: 'paciente123',
        cpf: '123.456.789-00', weight: 78, height: 1.75, age: 32,
        phone: '(11) 99999-1111', address: 'Rua das Flores, 123',
        createdAt: Date.now() - 86400000 * 10,
      },
      {
        id: 'p2', role: 'patient',
        name: 'Ana Carolina Lima', email: 'ana@email.com', password: 'paciente123',
        cpf: '987.654.321-00', weight: 62, height: 1.62, age: 28,
        phone: '(11) 99999-2222', address: 'Av. Paulista, 456',
        createdAt: Date.now() - 86400000 * 5,
      },
      {
        id: 'p3', role: 'patient',
        name: 'Carlos Eduardo Mendes', email: 'carlos@email.com', password: 'paciente123',
        cpf: '456.789.123-00', weight: 85, height: 1.80, age: 45,
        phone: '(11) 99999-3333', address: 'Rua dos Ipês, 789',
        createdAt: Date.now() - 86400000 * 2,
      },
      {
        id: 'p4', role: 'patient',
        name: 'Mariana Ferreira', email: 'mariana@email.com', password: 'paciente123',
        cpf: '321.654.987-00', weight: 55, height: 1.58, age: 35,
        phone: '(11) 99999-4444', address: 'Rua Bela Vista, 100',
        createdAt: Date.now() - 86400000 * 1,
      },
    ];
    saveUsers(users);

    // Seed exercícios para p1 e p2 (próximos 7 dias a partir de hoje)
    const today = new Date();
    const exData = {};
    ['p1', 'p2'].forEach(pid => {
      exData[pid] = {};
      for (let i = -2; i < 5; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        exData[pid][dateKey(d)] = [EXERCISES_DB[0], EXERCISES_DB[2], EXERCISES_DB[6]];
      }
    });
    storeExercisesData(exData);
  }

  // Carrega configurações salvas
  const s = getSettings();
  state.lang     = s.lang || 'pt';
  state.darkMode = s.dark  || false;

  applyTheme();
  applyLang();

  // Fecha modais ao clicar no overlay
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function (e) {
      if (e.target === this) {
        if (this.id === 'modal-video') closeVideoModal();
        else this.classList.add('hidden');
      }
    });
  });
}

// Inicializa ao carregar a página
initData();
