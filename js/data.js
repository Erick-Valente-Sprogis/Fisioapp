/* ============================================================
   DATA.JS — Constantes, estado global e helpers de storage
   ============================================================ */

// ---- MESES E DIAS DA SEMANA (por idioma) ----
const MONTHS_PT = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHS_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

const CAL_HEADER_PT = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const CAL_HEADER_EN = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const CAL_HEADER_ES = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];

// ---- BANCO DE EXERCÍCIOS (pré-definido pelo sistema) ----
const EXERCISES_DB = [
  { id: 1,  name: 'Agachamento',             desc: 'Fortalece membros inferiores',    video: 'https://www.youtube.com/embed/aclHkVaku9U', color: '#0B5E5E' },
  { id: 2,  name: 'Flexão de Braço',         desc: 'Fortalece membros superiores',    video: 'https://www.youtube.com/embed/IODxDxX7oi4', color: '#3D5A80' },
  { id: 3,  name: 'Abdominal Crunch',        desc: 'Fortalece core e abdômen',        video: 'https://www.youtube.com/embed/Xyd_fa5zoEU', color: '#6B2D8B' },
  { id: 4,  name: 'Prancha',                 desc: 'Estabilidade e força do core',    video: 'https://www.youtube.com/embed/pSHjTRCQxIw', color: '#B05E1A' },
  { id: 5,  name: 'Polichinelo',             desc: 'Cardio e aquecimento',            video: 'https://www.youtube.com/embed/iSSAk4XCsRA', color: '#1A7A4A' },
  { id: 6,  name: 'Caminhada 15min',         desc: 'Cardio de baixo impacto',         video: 'https://www.youtube.com/embed/njeZ29umqVE', color: '#2E6B8A' },
  { id: 7,  name: 'Alongamento Cervical',    desc: 'Alivia tensão no pescoço',        video: 'https://www.youtube.com/embed/bKl2XkFrVXs', color: '#7A3B1E' },
  { id: 8,  name: 'Alongamento Isquiotibiais', desc: 'Flexibilidade das pernas',      video: 'https://www.youtube.com/embed/e52DkBrk8uk', color: '#4A1A6B' },
  { id: 9,  name: 'Ponte Glútea',            desc: 'Fortalece glúteos e lombar',      video: 'https://www.youtube.com/embed/wPM8icPu6H8', color: '#5A3D1A' },
  { id: 10, name: 'Rotação de Ombros',       desc: 'Mobilidade dos ombros',           video: 'https://www.youtube.com/embed/jRjpTFXWMhw', color: '#0D4A6B' },
  { id: 11, name: 'Elevação de Panturrilha', desc: 'Fortalece panturrilhas',          video: 'https://www.youtube.com/embed/gwLzBJYoWlI', color: '#4A6B0D' },
  { id: 12, name: 'Supino com Halteres',     desc: 'Fortalece peitoral',              video: 'https://www.youtube.com/embed/VmB1G1K7v94', color: '#6B0D2E' },
];

// ---- EXERCÍCIOS DIÁRIOS (tela home do paciente) ----
const DAILY_EXERCISES = [
  { name: 'Alongamento Matinal',  video: 'https://www.youtube.com/watch?v=g_tea8ZNk5A', color: 'linear-gradient(135deg,#0B5E5E,#3ED8C8)', emoji: '🌅' },
  { name: 'Respiração Profunda',  video: 'https://www.youtube.com/watch?v=tybOi4hjZFQ', color: 'linear-gradient(135deg,#3D5A80,#7EAEF4)', emoji: '🧘' },
  { name: 'Mobilidade Articular', video: 'https://www.youtube.com/watch?v=oauvHSf7kqg', color: 'linear-gradient(135deg,#6B2D8B,#CC88FF)', emoji: '💪' },
  { name: 'Caminhada Leve',       video: 'https://www.youtube.com/watch?v=njeZ29umqVE', color: 'linear-gradient(135deg,#1A7A4A,#4ECDC4)', emoji: '🚶' },
];

// ---- TRADUÇÕES ----
const I18N = {
  pt: {
    welcome: 'Bem-vindo', enterCreds: 'Entre com suas credenciais',
    nameOrEmail: 'Nome ou Email', password: 'Senha', login: 'Entrar',
    forgotPw: 'Esqueci minha senha', patients: 'Pacientes',
    newPatient: '+ Cadastrar Paciente', searchPatient: 'Buscar paciente...',
    sortAZ: 'A → Z', sortZA: 'Z → A', sortNewest: 'Mais novos', sortOldest: 'Mais antigos',
    next: 'Próximo →', registerPatient: 'Cadastrar Paciente',
    fullName: 'Nome Completo', email: 'Email', cpf: 'CPF', weight: 'Peso (kg)', height: 'Altura (m)',
    save: 'Salvar', selectDays: 'Selecionar Dias', selectedPatients: 'Pacientes selecionados:',
    selectedDays: 'Dias selecionados:', exercises: 'Exercícios', addExercise: 'Adicionar Exercício',
    apply: 'Aplicar', patientProfile: 'Perfil do Paciente', editInfo: 'Editar Informações',
    regExercises: 'Cadastrar Exercícios', editPatient: 'Editar Paciente',
    age: 'Idade', phone: 'Telefone', address: 'Logradouro',
    home: 'Home', trainings: 'Meus Treinamentos', status: 'Meus Status', profile: 'Meu Perfil',
    settings: 'Configurações', darkMode: 'Modo Escuro', language: 'Linguagem',
    logout: 'Sair da Conta', dailyExercises: 'Exercícios Diários',
    activityWeek: 'Atividade Semanal', noTraining: 'Nenhum exercício para este dia.',
    doneDay: '✓ Concluir Treino do Dia', currentWeight: 'Peso atual',
    steps: 'Passos', calories: 'Calorias Gastas', totalExercises: 'Exercícios Totais',
    myInfo: 'Informações', editProfile: 'Editar Perfil',
    editMyNote: 'Você só pode editar telefone e logradouro.',
    tagline: 'Saúde em movimento',
    confirmExerciseMsg: 'Tem certeza que quer adicionar esse exercício à lista?',
    yes: 'Sim, adicionar', no: 'Não', cancel: 'Cancelar',
    selectExercise: 'Escolher Exercício', confirmTitle: 'Confirmar Exercício',
    forgotTitle: 'Recuperar Senha', forgotDesc: 'Digite seu email para receber instruções.',
    send: 'Enviar', today: 'Hoje',
  },
  en: {
    welcome: 'Welcome', enterCreds: 'Enter your credentials',
    nameOrEmail: 'Name or Email', password: 'Password', login: 'Sign In',
    forgotPw: 'Forgot my password', patients: 'Patients',
    newPatient: '+ New Patient', searchPatient: 'Search patient...',
    sortAZ: 'A → Z', sortZA: 'Z → A', sortNewest: 'Newest', sortOldest: 'Oldest',
    next: 'Next →', registerPatient: 'Register Patient',
    fullName: 'Full Name', email: 'Email', cpf: 'CPF', weight: 'Weight (kg)', height: 'Height (m)',
    save: 'Save', selectDays: 'Select Days', selectedPatients: 'Selected patients:',
    selectedDays: 'Selected days:', exercises: 'Exercises', addExercise: 'Add Exercise',
    apply: 'Apply', patientProfile: 'Patient Profile', editInfo: 'Edit Info',
    regExercises: 'Register Exercises', editPatient: 'Edit Patient',
    age: 'Age', phone: 'Phone', address: 'Address',
    home: 'Home', trainings: 'My Trainings', status: 'My Status', profile: 'My Profile',
    settings: 'Settings', darkMode: 'Dark Mode', language: 'Language',
    logout: 'Sign Out', dailyExercises: 'Daily Exercises',
    activityWeek: 'Weekly Activity', noTraining: 'No exercises for this day.',
    doneDay: '✓ Complete Day Training', currentWeight: 'Current weight',
    steps: 'Steps', calories: 'Calories Burned', totalExercises: 'Total Exercises',
    myInfo: 'Information', editProfile: 'Edit Profile',
    editMyNote: 'You can only edit phone and address.',
    tagline: 'Health in motion',
    confirmExerciseMsg: 'Are you sure you want to add this exercise to the list?',
    yes: 'Yes, add', no: 'No', cancel: 'Cancel',
    selectExercise: 'Select Exercise', confirmTitle: 'Confirm Exercise',
    forgotTitle: 'Recover Password', forgotDesc: 'Enter your email to receive instructions.',
    send: 'Send', today: 'Today',
  },
  es: {
    welcome: 'Bienvenido', enterCreds: 'Ingrese sus credenciales',
    nameOrEmail: 'Nombre o Email', password: 'Contraseña', login: 'Entrar',
    forgotPw: 'Olvidé mi contraseña', patients: 'Pacientes',
    newPatient: '+ Nuevo Paciente', searchPatient: 'Buscar paciente...',
    sortAZ: 'A → Z', sortZA: 'Z → A', sortNewest: 'Más nuevos', sortOldest: 'Más antiguos',
    next: 'Siguiente →', registerPatient: 'Registrar Paciente',
    fullName: 'Nombre Completo', email: 'Email', cpf: 'CPF', weight: 'Peso (kg)', height: 'Altura (m)',
    save: 'Guardar', selectDays: 'Seleccionar Días', selectedPatients: 'Pacientes seleccionados:',
    selectedDays: 'Días seleccionados:', exercises: 'Ejercicios', addExercise: 'Añadir Ejercicio',
    apply: 'Aplicar', patientProfile: 'Perfil del Paciente', editInfo: 'Editar Información',
    regExercises: 'Registrar Ejercicios', editPatient: 'Editar Paciente',
    age: 'Edad', phone: 'Teléfono', address: 'Dirección',
    home: 'Inicio', trainings: 'Mis Entrenamientos', status: 'Mis Estadísticas', profile: 'Mi Perfil',
    settings: 'Configuración', darkMode: 'Modo Oscuro', language: 'Idioma',
    logout: 'Cerrar Sesión', dailyExercises: 'Ejercicios Diarios',
    activityWeek: 'Actividad Semanal', noTraining: 'No hay ejercicios para este día.',
    doneDay: '✓ Completar Entrenamiento', currentWeight: 'Peso actual',
    steps: 'Pasos', calories: 'Calorías Quemadas', totalExercises: 'Ejercicios Totales',
    myInfo: 'Información', editProfile: 'Editar Perfil',
    editMyNote: 'Solo puede editar teléfono y dirección.',
    tagline: 'Salud en movimiento',
    confirmExerciseMsg: '¿Está seguro de que quiere agregar este ejercicio a la lista?',
    yes: 'Sí, agregar', no: 'No', cancel: 'Cancelar',
    selectExercise: 'Elegir Ejercicio', confirmTitle: 'Confirmar Ejercicio',
    forgotTitle: 'Recuperar Contraseña', forgotDesc: 'Ingrese su email para recibir instrucciones.',
    send: 'Enviar', today: 'Hoy',
  },
};

// ---- ESTADO GLOBAL ----
const state = {
  currentScreen:    'screen-login',
  history:          [],
  lang:             'pt',
  darkMode:         false,
  currentUser:      null,

  // Fluxo ADM
  selectedPatients: [],
  selectedDates:    [],
  calYear:          new Date().getFullYear(),
  calMonth:         new Date().getMonth(),

  // Fluxo de exercícios (ADM)
  exDayIndex:       0,
  exercisesByDay:   {},   // { dateStr: [{id, name, desc, color, video}] }
  pendingExercise:  null,
  editingPatientId: null,

  // Treinamentos (paciente)
  trainingDayIndex: 0,
  trainingDays:     [],

  chartInstance:    null,
};

// ---- HELPERS DE STORAGE (localStorage) ----
function storageLoad(key)    { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } }
function storageSave(key, v) { localStorage.setItem(key, JSON.stringify(v)); }

function getPatients()          { return storageLoad('fapp_users')?.filter(u => u.role === 'patient') || []; }
function getUsers()             { return storageLoad('fapp_users') || []; }
function saveUsers(u)           { storageSave('fapp_users', u); }

function getExercisesData()     { return storageLoad('fapp_exercises') || {}; }
function storeExercisesData(e)  { storageSave('fapp_exercises', e); }

function getCompletions()       { return storageLoad('fapp_completions') || {}; }
function saveCompletions(c)     { storageSave('fapp_completions', c); }

function getSettings()          { return storageLoad('fapp_settings') || { lang: 'pt', dark: false }; }
function saveSettings(s)        { storageSave('fapp_settings', s); }

// ---- HELPER DE DATA ----
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// ---- HELPERS DE IDIOMA / CALENDÁRIO ----
function getMonthNames() {
  if (state.lang === 'en') return MONTHS_EN;
  if (state.lang === 'es') return MONTHS_ES;
  return MONTHS_PT;
}

function getCalHeaders() {
  if (state.lang === 'en') return CAL_HEADER_EN;
  if (state.lang === 'es') return CAL_HEADER_ES;
  return CAL_HEADER_PT;
}
