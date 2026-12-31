// ============================================================
// MAX HYBRID — versión Firebase (Auth + Firestore, plan gratuito Spark)
// Pegá acá los datos de tu app web de Firebase (Configuración del proyecto > Tus apps).
// ============================================================
const firebaseConfig = {
  apiKey: 'AIzaSyCE1nkjZRa7c5_8sDZ3oEiiSmWfLKFS-1E',
  authDomain: 'maxhibryd-23479.firebaseapp.com',
  projectId: 'maxhibryd-23479',
  appId: '1:850104932249:web:8bdbdb050ca4196fbbe508'
};
const firebaseReady = !Object.values(firebaseConfig).some(v => String(v).includes('PEGAR_'));
let auth = null;
let db = null;
if (firebaseReady) {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();
}

const planEntrenamientoDefault = {
  lun: {
    dia: "[ LUN ]",
    enfoque: "Enfoque: Piernas (Cuádriceps & Glúteos)",
    grupo: "Pierna",
    ejercicios: [
      { nombre: "1. Sentadilla Pesada con Barra", series: "4x8", videoUrl: "", ejecucion: "Mantener espalda recta, bajar rompiendo el paralelo a 90° e impulsar con los talones." },
      { nombre: "2. Prensa 45°", series: "4x10", videoUrl: "", ejecucion: "Pies a la anchura de hombros, bajar de forma controlada sin despegar la cadera." },
      { nombre: "3. Estocadas Pasantes", series: "3x12", videoUrl: "", ejecucion: "Paso largo hacia adelante manteniendo el torso vertical." },
      { nombre: "4. Sillón de Cuádriceps", series: "3x15", videoUrl: "", ejecucion: "Extensión completa pausando 1 segundo en la parte superior." },
      { nombre: "5. Gemelos de Pie", series: "4x20", videoUrl: "", ejecucion: "Elevación máxima en punta de pies y descenso lento." }
    ]
  },
  mar: {
    dia: "[ MAR ]",
    enfoque: "Enfoque: Pecho & Tríceps",
    grupo: "Pecho",
    ejercicios: [
      { nombre: "1. Press Plano con Barra", series: "4x8", videoUrl: "", ejecucion: "Bajar la barra al esternón con retracción escapular." },
      { nombre: "2. Press Inclinado con Mancuernas", series: "4x10", videoUrl: "", ejecucion: "Banco a 30°, apertura controlada alineando codos." },
      { nombre: "3. Cruce de Poleas Altas", series: "3x12", videoUrl: "", ejecucion: "Llevar las manos al centro apretando el pectoral." },
      { nombre: "4. Press Francés", series: "3x10", videoUrl: "", ejecucion: "Codos fijos apuntando al techo, bajar hacia la frente." },
      { nombre: "5. Extensión en Polea Alta", series: "3x12", videoUrl: "", ejecucion: "Extender brazos hacia abajo abriendo la cuerda al final." }
    ]
  },
  mie: {
    dia: "[ MIÉ ]",
    enfoque: "Enfoque: Descanso Activo / Cardio",
    grupo: "Cardio",
    ejercicios: [
      { nombre: "1. Caminata Inclinada en Cinta", series: "30 min", videoUrl: "", ejecucion: "Inclinación 8-10, ritmo constante sin sostenerse." }
    ]
  },
  jue: {
    dia: "[ JUE ]",
    enfoque: "Enfoque: Espalda & Bíceps",
    grupo: "Espalda",
    ejercicios: [
      { nombre: "1. Jalón al Pecho", series: "4x8", videoUrl: "", ejecucion: "Traccionar la barra hacia el pecho enfocando los codos." },
      { nombre: "2. Remo con Barra", series: "4x10", videoUrl: "", ejecucion: "Torso a 45°, halar la barra hacia el ombligo." },
      { nombre: "3. Remo Unilateral Mancuerna", series: "3x12", videoUrl: "", ejecucion: "Traer la mancuerna hacia la cadera en curva." },
      { nombre: "4. Curl Bíceps Barra Z", series: "3x10", videoUrl: "", ejecucion: "Codos pegados a los costados sin balancear la espalda." },
      { nombre: "5. Curl Martillo", series: "3x12", videoUrl: "", ejecucion: "Agarre neutro enfocado en el braquial y antebrazos." }
    ]
  },
  vie: {
    dia: "[ VIE ]",
    enfoque: "Enfoque: Hombros & Abdomen",
    grupo: "Hombros",
    ejercicios: [
      { nombre: "1. Press Militar Mancuernas", series: "4x8", videoUrl: "", ejecucion: "Empujar verticalmente sin arquear en exceso la espalda." },
      { nombre: "2. Vuelos Laterales", series: "4x12", videoUrl: "", ejecucion: "Elevar brazos levemente alineados a los hombros." },
      { nombre: "3. Pájaros en Polea", series: "3x15", videoUrl: "", ejecucion: "Enfocar la tracción en el deltoides posterior." },
      { nombre: "4. Crunch Abdominal", series: "4x15", videoUrl: "", ejecucion: "Flexionar la columna contrayendo fuertemente el abdomen." },
      { nombre: "5. Plancha Isométrica", series: "3x60s", videoUrl: "", ejecucion: "Cuerpo alineado, glúteos y abdomen en tensión constante." }
    ]
  },
  sab: {
    dia: "[ SÁB ]",
    enfoque: "Enfoque: Isquios & Glúteos",
    grupo: "Glúteos",
    ejercicios: [
      { nombre: "1. Hip Thrust", series: "4x8", videoUrl: "", ejecucion: "Empujar con la cadera contrayendo glúteos arriba." },
      { nombre: "2. Peso Muerto Rumano", series: "4x10", videoUrl: "", ejecucion: "Llevar la cadera hacia atrás sintiendo el estiramiento en isquios." },
      { nombre: "3. Camilla Femoral", series: "3x12", videoUrl: "", ejecucion: "Flexión de piernas sin levantar la pelvis del banco." },
      { nombre: "4. Prensa Pies Altos", series: "3x12", videoUrl: "", ejecucion: "Pies arriba y abiertos para enfoque en cadena posterior." },
      { nombre: "5. Abductores en Máquina", series: "4x15", videoUrl: "", ejecucion: "Apertura completa sosteniendo 1 segundo la contracción." }
    ]
  },
  dom: {
    dia: "[ DOM ]",
    enfoque: "Enfoque: Descanso Total",
    grupo: "Descanso",
    ejercicios: [
      { nombre: "Descanso y Recuperación", series: "-", videoUrl: "", ejecucion: "Día libre para favorecer la regeneración muscular." }
    ]
  }
};

// El plan por defecto también se arma por bloques (los días con 4+ ejercicios se dividen en dos).
Object.values(planEntrenamientoDefault).forEach(d => {
  const l = d.ejercicios; delete d.ejercicios;
  d.bloques = l.length >= 4
    ? [{ titulo: 'Bloque de fuerza 1', ejercicios: l.slice(0, 3) }, { titulo: 'Bloque de fuerza 2', ejercicios: l.slice(3) }]
    : [{ titulo: 'Bloque de fuerza 1', ejercicios: l }];
});

// Planes guardados antes de esta versión: ejercicios sueltos -> un bloque. Además asegura el grupo muscular.
function normalizarEntrenamiento(plan) {
  DIAS.forEach(k => {
    const d = plan[k]; if (!d) return;
    if (!Array.isArray(d.bloques)) {
      d.bloques = [{ titulo: 'Bloque de fuerza 1', ejercicios: Array.isArray(d.ejercicios) ? d.ejercicios : [] }];
    }
    delete d.ejercicios;
    d.bloques.forEach(b => { if (!Array.isArray(b.ejercicios)) b.ejercicios = []; });
    if (d.grupo === undefined) d.grupo = planEntrenamientoDefault[k]?.grupo || '';
  });
  return plan;
}
const totalEjercicios = d => (d?.bloques || []).reduce((n, b) => n + b.ejercicios.length, 0);

// Comidas que cada usuario anota por su cuenta, y lista de compras general.
const CATEGORIAS_IDEAS = [['desayuno_merienda', 'Desayuno / Merienda'], ['almuerzo_cena', 'Almuerzo / Cena'], ['snacks', 'Snacks'], ['preentreno', 'Preentreno'], ['dulce', 'Dulce'], ['salado', 'Salado']];
// Ideas cargadas antes de juntar las categorías.
const CATEGORIA_ANTERIOR = { desayuno: 'desayuno_merienda', merienda: 'desayuno_merienda', almuerzo: 'almuerzo_cena', cena: 'almuerzo_cena' };
const COMIDAS = [['desayuno', 'Desayuno'], ['almuerzo', 'Almuerzo'], ['merienda', 'Merienda'], ['cena', 'Cena'], ['snacks', 'Snacks'], ['preentreno', 'Preentreno']];
const TIPOS = [['proteina', 'Proteínas'], ['carbos', 'Carbohidratos'], ['grasas', 'Grasas'], ['verduras', 'Verduras'], ['frutas', 'Frutas'], ['lacteos', 'Lácteos'], ['otros', 'Otros']];
// Si la app queda en segundo plano más de este tiempo, se cierra la sesión.

const DIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

function DIAS_HOY() { return DIAS[(new Date().getDay() + 6) % 7]; }

let currentUser = null;
let currentProfile = null;
let currentTargetUserId = null;
let currentTargetEmail = null;
let currentTargetName = '';
let adminUsuarios = [];
let guardadoPendiente = Promise.resolve();
let currentTraining = null;
let comidas = {};              // lo que anotó el usuario que se está viendo
let comidasCargadas = false;
let errorComidas = false;
let dejarDeEscucharComidas = null;
let contenidoCompras = [];
let categoriaIdeas = '';
const bloquesComida = new Set(['desayuno']);
let currentDayEntrenamiento = 'lun';
let currentDayNutricion = DIAS_HOY();
let editingDiaKey = null;
let editingIndex = null;
let editingBloque = null;
const bloquesAbiertos = new Set();
const diasIniciados = new Set();
let isRegistering = false;
const cacheImagenes = new Map();

const ERRORES = {
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
  'auth/user-not-found': 'Correo o contraseña incorrectos.',
  'auth/invalid-email': 'El correo no es válido.',
  'auth/email-already-in-use': 'Ese correo ya está registrado. Iniciá sesión.',
  'auth/weak-password': 'La contraseña es muy débil.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  'auth/network-request-failed': 'No hay conexión con el servidor. Revisá tu internet.',
  'auth/operation-not-allowed': 'Falta activar "Correo y contraseña" en Firebase > Authentication.',
  'permission-denied': 'No tenés permiso para hacer esto. Revisá que hayas pegado las reglas de Firestore.'
};

function escaparHTML(value = '') {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
/* ---------- Helpers de presentación ---------- */
const NOMBRES_DIA = { lun: 'Lunes', mar: 'Martes', mie: 'Miércoles', jue: 'Jueves', vie: 'Viernes', sab: 'Sábado', dom: 'Domingo' };
const limpiarDia = (t = '') => String(t).replace(/[\[\]]/g, '').trim();                      // "[ LUN ]" -> "LUN"
const limpiarEnfoque = (t = '') => String(t).replace(/^\s*enfoque:\s*/i, '').trim();          // "Enfoque: X" -> "X"
const limpiarNombre = (t = '') => String(t).replace(/^\s*\d+\s*[.)]\s+/, '').trim();          // "1. Sentadilla" -> "Sentadilla"
const formatearSeries = (t = '') => String(t).trim().replace(/(\d)\s*[xX]\s*(\d)/g, '$1×$2'); // "4x8" -> "4×8"
const numero = n => String(n).padStart(2, '0');
const ICONO_MAS = '<svg class="bloque-mas" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const ICONO_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
const ICONO_CHEVRON = '<svg class="ejercicio-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
// Marca en qué paso falló una operación, para poder diagnosticar errores desde el celular.
async function paso(nombre, promesa) {
  try { return await promesa; }
  catch (e) { if (e && typeof e === 'object') e.paso = nombre; throw e; }
}
function informar(error, fallback = 'Ocurrió un error. Revisá la configuración y volvé a intentar.') {
  console.error(error);
  const detalle = error?.paso ? `\n\n(Paso que falló: ${error.paso})` : '';
  alert((ERRORES[error?.code] || error?.message || fallback) + detalle);
}
function verificarAdmin() {
  const name = document.getElementById('userDisplayName');
  if (name && currentUser) name.textContent = (currentProfile?.display_name || currentUser.email.split('@')[0]).toUpperCase();
  const isAdmin = currentProfile?.role === 'admin';
  document.body.classList.toggle('is-admin', isAdmin);
  const panel = document.getElementById('adminPanel');
  const adminMenu = document.getElementById('adminMenuItem');
  if (panel) panel.hidden = !isAdmin;
  if (adminMenu) adminMenu.hidden = !isAdmin;
  const bar = document.getElementById('adminBar'); if (bar) bar.hidden = !isAdmin;
}

/* ---------- VIDEOS (por enlace) ---------- */
function videoEmbedHTML(url, autoplay = false) {
  url = (url || '').trim();
  if (!/^https:\/\//i.test(url)) return '';
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `<div class="video-box"><iframe sandbox="allow-scripts allow-same-origin allow-presentation" src="https://www.youtube.com/embed/${yt[1]}${autoplay ? '?autoplay=1' : ''}" title="Video del ejercicio" allow="autoplay; fullscreen" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
  const dr = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (dr) return `<div class="video-box"><iframe sandbox="allow-scripts allow-same-origin allow-presentation" src="https://drive.google.com/file/d/${dr[1]}/preview" title="Video del ejercicio" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
  return `<div class="video-box"><video src="${escaparHTML(url)}" controls ${autoplay ? 'autoplay playsinline' : 'preload="metadata"'}></video></div>`;
}

/* ---------- FOTOS (se achican y se guardan en Firestore) ---------- */
function redimensionarImagen(file, max = 640, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la imagen.')); };
    img.src = url;
  });
}
/* ---------- DATOS ---------- */
function estadoGuardado(estado) {
  const el = document.getElementById('abStatus'); if (!el) return;
  el.dataset.state = estado;
  el.textContent = { saving: 'Guardando…', saved: 'Guardado', error: 'Error · reintentar' }[estado];
}
async function guardarBaseDatosNube() {
  if (!currentTargetUserId) throw new Error('No hay un plan de usuario seleccionado.');
  // Se toma una "foto" del plan y del alumno en el momento de guardar: si cambiás de alumno mientras guarda, no se mezcla nada.
  const uid = currentTargetUserId, training = currentTraining;
  estadoGuardado('saving');
  const p = db.collection('user_plans').doc(uid).set({ training, updated_at: firebase.firestore.FieldValue.serverTimestamp() }, { mergeFields: ['training', 'updated_at'] });
  guardadoPendiente = p.catch(() => {});
  try { await p; if (uid === currentTargetUserId) estadoGuardado('saved'); }
  catch (e) { estadoGuardado('error'); throw e; }
}
async function cargarPlanUsuario(userId, email, nombre) {
  currentTargetUserId = userId;
  document.body.classList.remove('sin-alumno');
  currentTargetEmail = email;
  currentTargetName = nombre || (email || '').split('@')[0];
  const snap = await paso('leer plan', db.collection('user_plans').doc(userId).get());
  if (!snap.exists) {
    // Sin plan guardado: se muestra el plan por defecto y NO se escribe nada.
    // El documento se crea recién cuando el administrador lo edita y guarda.
    currentTraining = structuredClone(planEntrenamientoDefault);
  } else {
    const data = snap.data();
    currentTraining = data.training && Object.keys(data.training).length ? data.training : structuredClone(planEntrenamientoDefault);
  }
  normalizarEntrenamiento(currentTraining);
  bloquesAbiertos.clear(); diasIniciados.clear();
  estadoGuardado('saved');
  actualizarUIAdmin();
  await refrescarPlanes();
}
// El administrador no tiene plan propio: hasta elegir un alumno no se muestra ninguno.
function sinAlumno() {
  currentTargetUserId = null; currentTargetEmail = null; currentTargetName = ''; currentTraining = null;
  document.body.classList.add('sin-alumno');
  window.cargarTiraDiasEntrenamiento?.();
  actualizarUIAdmin();
  escucharMarcas(null);
}
async function refrescarPlanes() {
  window.cargarTiraDiasEntrenamiento?.();
  await window.cargarDiaEntrenamiento(currentDayEntrenamiento);
  window.cargarResumenSemanalEntrenamiento();
  escucharComidas(currentTargetUserId);
  escucharMarcas(currentTargetUserId);
}
// Escucha en vivo las comidas del usuario que se está viendo.
function escucharComidas(uid) {
  dejarDeEscucharComidas?.();
  comidas = {}; comidasCargadas = false; errorComidas = false;
  window.cargarDiaNutricion(currentDayNutricion);
  window.cargarResumenSemanalNutricion();
  dejarDeEscucharComidas = db.collection('comidas_usuario').doc(uid).onSnapshot({ includeMetadataChanges: true }, snap => {
    if (uid !== currentTargetUserId) return;
    comidas = snap.exists ? (snap.data().dias || {}) : {};
    // Sin confirmación del servidor no se permite escribir, para no pisar lo ya guardado.
    comidasCargadas = comidasCargadas || snap.exists || !snap.metadata.fromCache;
    window.pintarComidas();
    window.cargarResumenSemanalNutricion();
  }, error => {
    console.warn('No se pudieron leer las comidas', error);
    if (uid !== currentTargetUserId) return;
    errorComidas = true; window.pintarComidas();
  });
}
async function cargarPerfilYAplicacion(authUser) {
  currentUser = authUser;
  const ref = db.collection('profiles').doc(authUser.uid);
  const email = (authUser.email || '').toLowerCase();
  // Se crea el perfil solo si no existe (transacción: evita escrituras repetidas si la página carga dos veces).
  await paso('crear perfil', db.runTransaction(async tx => {
    const actual = await tx.get(ref);
    if (!actual.exists) {
      tx.set(ref, { email, display_name: email.split('@')[0], role: 'user', aprobado: false, created_at: firebase.firestore.FieldValue.serverTimestamp() });
    }
  }));
  const snap = await paso('leer perfil', ref.get());
  currentProfile = { id: authUser.uid, ...snap.data() };
  if (currentProfile.role !== 'admin' && currentProfile.aprobado === false) {
    await auth.signOut();
    alert('Tu solicitud fue enviada. Vas a poder entrar cuando tu entrenador la acepte.');
    return;
  }
  verificarAdmin();
  document.getElementById('auth-screen').style.display = 'none';
  document.querySelectorAll('.app-section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-inicio')?.classList.add('active');
  if (currentProfile.role === 'admin') await cargarListaUsuarios();
  if (currentProfile.role === 'admin') sinAlumno();
  else await cargarPlanUsuario(authUser.uid, authUser.email, '');
  await cargarContenidoGeneral();
  await cargarExtras();
}
/* ---------- ADMIN: alumnos, barra fija y hoja de selección ---------- */
const iniciales = t => (t || '?').trim().split(/[\s._@-]+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase() || '?';
let toastTimer;
function mostrarToast(msg) {
  const t = document.getElementById('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function actualizarUIAdmin() {
  if (currentProfile?.role !== 'admin') return;
  const hay = !!currentTargetUserId;
  const nombre = hay ? currentTargetName : 'Elegí un alumno';
  const inicial = hay ? iniciales(currentTargetName) : '?';
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('abName', nombre); set('abAvatar', inicial);
  set('admCurName', nombre); set('admCurAvatar', inicial);
  set('admCurEmail', hay ? (currentTargetEmail || '') : '');
  document.querySelectorAll('.adm-user').forEach(el => el.classList.toggle('selected', el.dataset.uid === currentTargetUserId));
}
function renderUsuarios(wrap, filtro = '') {
  if (!wrap) return;
  const q = filtro.trim().toLowerCase();
  const items = adminUsuarios.filter(u => u.aprobado !== false).filter(u => !q || `${u.display_name || ''} ${u.email || ''}`.toLowerCase().includes(q));
  wrap.innerHTML = '';
  if (!items.length) { const p = document.createElement('p'); p.className = 'adm-empty'; p.textContent = q ? 'No hay alumnos que coincidan.' : 'Todavía no hay alumnos registrados.'; wrap.appendChild(p); return; }
  items.forEach(u => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'adm-user'; btn.dataset.uid = u.id;
    if (u.id === currentTargetUserId) btn.classList.add('selected');
    const av = document.createElement('span'); av.className = 'adm-avatar'; av.textContent = iniciales(u.display_name || u.email);
    const info = document.createElement('span'); info.className = 'adm-user-info';
    const n = document.createElement('b'); n.textContent = u.display_name || (u.email || '').split('@')[0];
    const m = document.createElement('small'); m.textContent = u.email || '';
    info.append(n, m);
    const ok = document.createElement('span'); ok.className = 'adm-check'; ok.textContent = '✓';
    btn.append(av, info, ok);
    btn.addEventListener('click', () => seleccionarUsuario(u));
    if (wrap.id !== 'adminUsersList') { wrap.appendChild(btn); return; }
    const fila = document.createElement('div'); fila.className = 'adm-fila';
    const del = botonAdmin('Eliminar', 'adm-eliminar', () => eliminarAlumno(u));
    fila.append(btn, del);
    wrap.appendChild(fila);
  });
}
function renderTodasLasListas() {
  renderUsuarios(document.getElementById('adminUsersList'), document.getElementById('adminSearch')?.value || '');
  renderUsuarios(document.getElementById('uSheetList'), document.getElementById('uSheetSearch')?.value || '');
}
async function seleccionarUsuario(u) {
  if (u.id === currentTargetUserId) { cerrarHojaUsuarios(); return; }
  try {
    await guardadoPendiente; // si hay algo guardándose, se espera antes de cambiar
    await cargarPlanUsuario(u.id, u.email, u.display_name || (u.email || '').split('@')[0]);
    cerrarHojaUsuarios();
    mostrarToast(`Editando a ${currentTargetName}`);
  } catch (e) { informar(e); }
}
function abrirHojaUsuarios() {
  document.getElementById('uSheet')?.classList.add('open');
  document.getElementById('uSheetOverlay')?.classList.add('open');
  const i = document.getElementById('uSheetSearch'); if (i) i.value = '';
  renderTodasLasListas();
}
function cerrarHojaUsuarios() {
  document.getElementById('uSheet')?.classList.remove('open');
  document.getElementById('uSheetOverlay')?.classList.remove('open');
}
function botonAdmin(texto, clase, accion) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = clase; b.textContent = texto;
  b.addEventListener('click', accion);
  return b;
}
function renderSolicitudes() {
  const lista = document.getElementById('adminUsersList'); if (!lista) return;
  let caja = document.getElementById('adminSolicitudes');
  if (!caja) { caja = document.createElement('div'); caja.id = 'adminSolicitudes'; lista.before(caja); }
  const pendientes = adminUsuarios.filter(u => u.aprobado === false);
  caja.hidden = !pendientes.length;
  caja.innerHTML = `<b>Solicitudes pendientes (${pendientes.length})</b>`;
  pendientes.forEach(u => {
    const fila = document.createElement('div'); fila.className = 'adm-solicitud';
    const mail = document.createElement('span'); mail.textContent = u.email || u.id;
    fila.append(mail,
      botonAdmin('Aceptar', 'adm-aceptar', () => aceptarAlumno(u)),
      botonAdmin('Rechazar', 'adm-eliminar', () => eliminarAlumno(u)));
    caja.appendChild(fila);
  });
}
async function aceptarAlumno(u) {
  try {
    await db.collection('profiles').doc(u.id).update({ aprobado: true });
    await cargarListaUsuarios(); mostrarToast('Alumno aceptado');
  } catch (e) { informar(e, 'No se pudo aceptar. Revisá las reglas de Firebase.'); }
}
async function eliminarAlumno(u) {
  if (!confirm(`¿Eliminar a ${u.email}? Se borran su plan, sus comidas y su progreso.`)) return;
  try {
    const plan = db.collection('user_plans').doc(u.id);
    const fotos = await plan.collection('media').get();
    await Promise.all(fotos.docs.map(d => d.ref.delete()));
    await Promise.all([plan.delete(), db.collection('comidas_usuario').doc(u.id).delete(), db.collection('progreso_usuario').doc(u.id).delete()]);
    await db.collection('profiles').doc(u.id).delete();
    if (u.id === currentTargetUserId) sinAlumno();
    await cargarListaUsuarios(); mostrarToast('Eliminado');
  } catch (e) { informar(e, 'No se pudo eliminar. Revisá las reglas de Firebase.'); }
}
async function cargarListaUsuarios() {
  const wrap = document.getElementById('adminUsersList');
  if (!wrap) return;
  wrap.innerHTML = '<p class="adm-empty">Cargando alumnos…</p>';
  let snap;
  try { snap = await paso('listar usuarios', db.collection('profiles').orderBy('email').get()); }
  catch (error) { wrap.innerHTML = '<p class="adm-empty">No se pudieron cargar los alumnos.</p>'; throw error; }
  adminUsuarios = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.role !== 'admin');
  renderTodasLasListas();
  renderSolicitudes();
  actualizarUIAdmin();
}
function iniciarControlesAdmin() {
  document.getElementById('adminSearch')?.addEventListener('input', e => renderUsuarios(document.getElementById('adminUsersList'), e.target.value));
  document.getElementById('uSheetSearch')?.addEventListener('input', e => renderUsuarios(document.getElementById('uSheetList'), e.target.value));
  document.getElementById('adminRefreshUsers')?.addEventListener('click', () => cargarListaUsuarios().then(() => mostrarToast('Lista actualizada')).catch(informar));
  ['abSwitch', 'abWho'].forEach(id => document.getElementById(id)?.addEventListener('click', abrirHojaUsuarios));
  document.getElementById('uSheetClose')?.addEventListener('click', cerrarHojaUsuarios);
  document.getElementById('uSheetOverlay')?.addEventListener('click', cerrarHojaUsuarios);
  document.getElementById('abStatus')?.addEventListener('click', e => {
    if (e.currentTarget.dataset.state === 'error') guardarBaseDatosNube().catch(informar);
  });
  document.querySelectorAll('.adm-go').forEach(b => b.addEventListener('click', () => {
    document.querySelector(`.menu-item[data-target="${b.dataset.goto}"]`)?.click();
  }));
  // la barra queda justo debajo de la barra superior, sea cual sea su alto
  const ajustar = () => document.documentElement.style.setProperty('--topbar-h', (document.querySelector('.top-bar')?.offsetHeight || 56) + 'px');
  ajustar(); window.addEventListener('resize', ajustar);
}
function exigirAdmin() {
  if (currentProfile?.role !== 'admin') throw new Error('Esta acción está reservada al administrador.');
}

/* ---------- INTERFAZ ---------- */
function inicializarInterfaz() {
  const authForm = document.getElementById('authForm');
  const authEmail = document.getElementById('authEmail');
  const authPassword = document.getElementById('authPassword');
  const authSubmitBtn = document.getElementById('authSubmitBtn');
  const authToggleBtn = document.getElementById('authToggleBtn');
  const togglePasswordBtn = document.getElementById('togglePassword');
  const logoutBtn = document.getElementById('logoutBtn');

  if (!firebaseReady) {
    const warning = document.createElement('p');
    warning.style.cssText = 'color:#ff6b63;font-size:.8rem;line-height:1.4;margin-top:8px';
    warning.textContent = 'Falta pegar la configuración de Firebase al comienzo de app.js.';
    authForm?.appendChild(warning);
  }
  togglePasswordBtn?.addEventListener('click', () => {
    const next = authPassword.type === 'password' ? 'text' : 'password'; authPassword.type = next;
    togglePasswordBtn.textContent = next === 'password' ? '👁️' : '👁️‍🗨️';
  });
  authToggleBtn?.addEventListener('click', () => {
    isRegistering = !isRegistering;
    authSubmitBtn.textContent = isRegistering ? 'Crear cuenta' : 'Iniciar sesión';
    authToggleBtn.textContent = isRegistering ? '¿Ya tenés cuenta? Iniciá sesión' : '¿No tenés cuenta? Registrate acá';
    authPassword.autocomplete = isRegistering ? 'new-password' : 'current-password';
    const authTitle = document.getElementById('authTitle'), authSub = document.getElementById('authSub');
    if (authTitle) authTitle.innerHTML = isRegistering ? 'Creá<br>tu cuenta.' : 'Tu plan.<br>Tu progreso.';
    if (authSub) authSub.textContent = isRegistering ? 'Registrate para acceder a tu rutina y a tus comidas.' : 'Iniciá sesión para ver tu rutina y tus comidas.';
  });
  authForm?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!firebaseReady) { alert('Pegá la configuración de Firebase al comienzo de app.js.'); return; }
    authSubmitBtn.disabled = true;
    try {
      const email = authEmail.value.trim().toLowerCase(); const password = authPassword.value;
      if (isRegistering && password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
      marcarActividad();
      // El resto (cargar perfil y plan) lo hace onAuthStateChanged.
      if (isRegistering) await auth.createUserWithEmailAndPassword(email, password);
      else await auth.signInWithEmailAndPassword(email, password);
    } catch (error) { informar(error, 'No se pudo iniciar sesión o registrar la cuenta.'); }
    finally { authSubmitBtn.disabled = false; }
  });
  logoutBtn?.addEventListener('click', async e => { e.preventDefault(); try { await auth.signOut(); location.reload(); } catch (err) { informar(err); } });

  const sidebar = document.getElementById('sidebar'), overlay = document.getElementById('overlay');
  const openMenu = document.getElementById('openMenu'), closeMenu = document.getElementById('closeMenu');
  const menuItems = document.querySelectorAll('.menu-item'), sections = document.querySelectorAll('.app-section');
  openMenu?.addEventListener('click', () => { sidebar.classList.add('open'); overlay.classList.add('active'); });
  const cerrarMenu = () => { sidebar.classList.remove('open'); overlay.classList.remove('active'); };
  closeMenu?.addEventListener('click', cerrarMenu); overlay?.addEventListener('click', cerrarMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });
  // Marca en el menú la sección visible y muestra el nombre del usuario.
  const sincronizarMenu = () => {
    menuItems.forEach(i => {
      if (document.getElementById(i.dataset.target)?.classList.contains('active')) i.setAttribute('aria-current', 'page');
      else i.removeAttribute('aria-current');
    });
    const nombre = (document.getElementById('userDisplayName')?.textContent || 'Atleta').trim().toLowerCase();
    document.getElementById('smName').textContent = nombre;
    document.getElementById('smAvatar').textContent = iniciales(nombre);
  };
  const observador = new MutationObserver(sincronizarMenu);
  sections.forEach(s => observador.observe(s, { attributes: true, attributeFilter: ['class'] }));
  const elNombre = document.getElementById('userDisplayName');
  if (elNombre) observador.observe(elNombre, { childList: true });
  sincronizarMenu();
  menuItems.forEach(item => {
    if (item.id === 'logoutBtn') return;
    item.addEventListener('click', e => {
      e.preventDefault(); const targetId = item.getAttribute('data-target');
      sections.forEach(sec => sec.classList.remove('active'));
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('active');
        const single = target.querySelector('.view-single'), full = target.querySelector('.view-full'), muscle = target.querySelector('.view-muscle-videos'), idea = target.querySelector('.view-idea'), categoria = target.querySelector('.view-categoria');
        if (single) single.classList.remove('hidden'); if (full) full.classList.add('hidden'); if (muscle) muscle.classList.add('hidden'); if (idea) idea.classList.add('hidden'); if (categoria) categoria.classList.add('hidden');
      }
      cerrarMenu();
    });
  });
  document.querySelectorAll('.btn-ver-completo').forEach(btn => btn.addEventListener('click', () => {
    const parent = btn.closest('.app-section'), single = parent.querySelector('.view-single'), full = parent.querySelector('.view-full');
    if (single && full) { single.classList.add('hidden'); full.classList.remove('hidden'); }
  }));
  document.querySelectorAll('.view-full .btn-volver').forEach(btn => btn.addEventListener('click', () => {
    const parent = btn.closest('.app-section'), single = parent.querySelector('.view-single'), full = parent.querySelector('.view-full');
    if (single && full) { full.classList.add('hidden'); single.classList.remove('hidden'); }
  }));
  const muscleView = document.querySelector('.view-muscle-videos'), singleViewTraining = document.querySelector('#sec-entrenamiento .view-single');
  const muscleTitle = document.getElementById('muscleTitle');
  document.querySelectorAll('#sec-entrenamiento [data-muscle]').forEach(card => card.addEventListener('click', () => {
    const muscle = card.getAttribute('data-muscle');
    if (muscle && muscleTitle && muscleView && singleViewTraining) { muscleTitle.textContent = muscle; singleViewTraining.classList.add('hidden'); muscleView.classList.remove('hidden'); window.renderVideosMusculo?.(muscle); window.scrollTo(0, 0); }
  }));
  document.getElementById('btnVolverMusculo')?.addEventListener('click', () => { muscleView?.classList.add('hidden'); singleViewTraining?.classList.remove('hidden'); });

  /* --- Edición de entrenamiento: día, bloques y ejercicios --- */
  const editModal = document.getElementById('editModal');
  const editBloqueModal = document.getElementById('editBloqueModal');
  const editDiaModal = document.getElementById('editDiaModal');
  [['closeEditModal', editModal], ['closeEditBloqueModal', editBloqueModal], ['closeEditDiaModal', editDiaModal]].forEach(([id, modal]) => {
    document.getElementById(id)?.addEventListener('click', () => modal.classList.remove('active-modal'));
    modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active-modal'); });
  });
  const guardarYRefrescar = async diaKey => {
    await guardarBaseDatosNube();
    await window.cargarDiaEntrenamiento(diaKey);
    window.cargarResumenSemanalEntrenamiento();
    window.cargarTiraDiasEntrenamiento();
  };

  // Día: grupo muscular + enfoque
  document.getElementById('btnEditarDia')?.addEventListener('click', () => {
    try {
      exigirAdmin(); const d = currentTraining[currentDayEntrenamiento];
      document.getElementById('editDiaTitulo').textContent = `Editar ${NOMBRES_DIA[currentDayEntrenamiento]}`;
      document.getElementById('editDiaGrupo').value = d.grupo || '';
      document.getElementById('editDiaEnfoque').value = limpiarEnfoque(d.enfoque);
      editDiaModal.classList.add('active-modal');
    } catch (e) { informar(e); }
  });
  document.getElementById('editDiaForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      exigirAdmin(); const d = currentTraining[currentDayEntrenamiento];
      d.grupo = document.getElementById('editDiaGrupo').value.trim();
      d.enfoque = document.getElementById('editDiaEnfoque').value.trim();
      await guardarYRefrescar(currentDayEntrenamiento);
      editDiaModal.classList.remove('active-modal');
    } catch (err) { informar(err); }
  });

  // Bloques (índice -1 = bloque nuevo)
  window.editarBloque = (diaKey, bi) => {
    try {
      exigirAdmin(); editingDiaKey = diaKey; editingBloque = bi;
      document.getElementById('editBloqueTitulo').textContent = bi === -1 ? 'Agregar bloque' : 'Renombrar bloque';
      document.getElementById('editBloqueNombre').value = bi === -1 ? `Bloque de fuerza ${currentTraining[diaKey].bloques.length + 1}` : currentTraining[diaKey].bloques[bi].titulo;
      editBloqueModal.classList.add('active-modal');
    } catch (e) { informar(e); }
  };
  document.getElementById('editBloqueForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      exigirAdmin(); const d = currentTraining[editingDiaKey];
      const titulo = document.getElementById('editBloqueNombre').value.trim();
      if (editingBloque === -1) { d.bloques.push({ titulo, ejercicios: [] }); bloquesAbiertos.add(`${editingDiaKey}:${d.bloques.length - 1}`); }
      else d.bloques[editingBloque].titulo = titulo;
      await guardarYRefrescar(editingDiaKey);
      editBloqueModal.classList.remove('active-modal');
    } catch (err) { informar(err); }
  });
  window.eliminarBloque = async (diaKey, bi) => {
    try {
      exigirAdmin(); const b = currentTraining[diaKey].bloques[bi];
      const extra = b.ejercicios.length ? ` Se eliminarán también sus ${b.ejercicios.length} ejercicio(s).` : '';
      if (!confirm(`¿Eliminar "${b.titulo}"?${extra}`)) return;
      currentTraining[diaKey].bloques.splice(bi, 1);
      [...bloquesAbiertos].filter(k => k.startsWith(diaKey + ':')).forEach(k => bloquesAbiertos.delete(k));
      await guardarYRefrescar(diaKey);
    } catch (err) { informar(err); }
  };
  document.getElementById('btnAgregarBloque')?.addEventListener('click', () => window.editarBloque(currentDayEntrenamiento, -1));

  // Ejercicios (índice -1 = ejercicio nuevo dentro del bloque)
  window.editarEjercicio = (diaKey, bi, index) => {
    try {
      exigirAdmin(); editingDiaKey = diaKey; editingBloque = bi; editingIndex = index;
      const ej = index === -1 ? { nombre: '', series: '', ejecucion: '', videoUrl: '', superserie: '' } : currentTraining[diaKey].bloques[bi].ejercicios[index];
      document.getElementById('editModalTitulo').textContent = index === -1 ? 'Agregar ejercicio' : 'Editar ejercicio';
      document.getElementById('editModalBloque').textContent = currentTraining[diaKey].bloques[bi].titulo;
      document.getElementById('editNombre').value = limpiarNombre(ej.nombre);
      document.getElementById('editSeries').value = ej.series;
      document.getElementById('editTecnica').value = ej.ejecucion;
      document.getElementById('editVideoUrl').value = ej.videoUrl || '';
      document.getElementById('editSuperserie').value = ej.superserie || '';
      editModal.classList.add('active-modal');
    } catch (e) { informar(e); }
  };
  document.getElementById('editExerciseForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      exigirAdmin();
      const lista = currentTraining[editingDiaKey].bloques[editingBloque].ejercicios;
      const videoUrl = document.getElementById('editVideoUrl').value.trim();
      if (videoUrl && !/^https:\/\//i.test(videoUrl)) throw new Error('El enlace del video debe empezar con https://');
      const datos = {
        nombre: document.getElementById('editNombre').value.trim(),
        series: document.getElementById('editSeries').value.trim(),
        ejecucion: document.getElementById('editTecnica').value.trim(),
        videoUrl,
        superserie: document.getElementById('editSuperserie').value.trim()
      };
      if (editingIndex === -1) {
        // Si pertenece a una superserie existente, se coloca junto a ella.
        let pos = lista.length;
        if (datos.superserie) { const ult = lista.map(x => x.superserie || '').lastIndexOf(datos.superserie); if (ult !== -1) pos = ult + 1; }
        lista.splice(pos, 0, datos);
      } else Object.assign(lista[editingIndex], datos);
      bloquesAbiertos.add(`${editingDiaKey}:${editingBloque}`);
      await guardarYRefrescar(editingDiaKey);
      editModal.classList.remove('active-modal');
    } catch (err) { informar(err); }
  });
  window.eliminarEjercicio = async (diaKey, bi, index) => {
    try {
      exigirAdmin(); if (!confirm('¿Seguro que deseas eliminar este ejercicio?')) return;
      currentTraining[diaKey].bloques[bi].ejercicios.splice(index, 1);
      await guardarYRefrescar(diaKey);
    } catch (err) { informar(err); }
  };

  /* --- Entrenamiento: render --- */
  const trainingButtons = document.querySelectorAll('#sec-entrenamiento .days-bar .day-btn');
  const elEntrenDia = document.getElementById('entrenamientoDiaTitulo'), elEntrenEnfoque = document.getElementById('entrenamientoEnfoque'), elEntrenLista = document.getElementById('entrenamientoListaEjercicios'), elEntrenScrollSemanal = document.getElementById('entrenamientoScrollSemanal');
  const miniaturaHTML = url => {
    const yt = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return yt ? `<img src="https://i.ytimg.com/vi/${yt[1]}/mqdefault.jpg" alt="" loading="lazy">` : ICONO_PLAY;
  };
  const crearEjercicio = (diaKey, bi, idx, ej) => {
    const div = document.createElement('div'); div.className = 'ejercicio-item';
    const videoHTML = videoEmbedHTML(ej.videoUrl) || '<div class="video-vacio">Sin video cargado.</div>';
    const series = formatearSeries(ej.series);
    const meta = series && series !== '-' ? `<span class="ejercicio-meta">${escaparHTML(series)}</span>` : '';
    div.innerHTML = `<div class="ejercicio-header" role="button" tabindex="0" aria-expanded="false"><span class="ejercicio-thumb">${miniaturaHTML(ej.videoUrl)}</span><span class="ejercicio-info"><span class="ejercicio-nombre">${escaparHTML(limpiarNombre(ej.nombre))}</span>${meta}</span>${ICONO_CHEVRON}</div><div class="ejercicio-body"><div class="ejercicio-body-inner">${videoHTML}<p class="ejercicio-ejecucion"><span class="ejercicio-tag">Técnica</span>${escaparHTML(ej.ejecucion)}</p><div class="admin-edit-tools"><button type="button" class="admin-pencil-btn" data-edit>Editar ejercicio / video</button><button type="button" class="admin-trash-btn" data-delete>Eliminar</button></div></div></div>`;
    const header = div.querySelector('.ejercicio-header');
    const alternar = () => {
      const active = div.classList.contains('active');
      elEntrenLista.querySelectorAll('.ejercicio-item.active').forEach(item => { item.classList.remove('active'); item.querySelector('.ejercicio-header')?.setAttribute('aria-expanded', 'false'); });
      if (!active) { div.classList.add('active'); header.setAttribute('aria-expanded', 'true'); }
    };
    header.addEventListener('click', alternar);
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
    div.querySelector('[data-edit]')?.addEventListener('click', () => window.editarEjercicio(diaKey, bi, idx));
    div.querySelector('[data-delete]')?.addEventListener('click', () => window.eliminarEjercicio(diaKey, bi, idx));
    return div;
  };
  window.cargarTiraDiasEntrenamiento = () => {
    trainingButtons.forEach(btn => {
      const dg = btn.querySelector('.dg'); if (!dg) return;
      const g = (currentTraining?.[btn.getAttribute('data-day')]?.grupo || '').trim();
      dg.textContent = g; dg.title = g;
    });
  };
  window.cargarDiaEntrenamiento = async diaKey => {
    currentDayEntrenamiento = diaKey; const data = currentTraining?.[diaKey]; if (!data || !elEntrenLista) return;
    if (!diasIniciados.has(diaKey)) { diasIniciados.add(diaKey); bloquesAbiertos.add(`${diaKey}:0`); } // el primer bloque arranca abierto
    if (elEntrenDia) elEntrenDia.textContent = NOMBRES_DIA[diaKey] || limpiarDia(data.dia);
    const elGrupo = document.getElementById('entrenamientoGrupo');
    if (elGrupo) { const g = (data.grupo || '').trim(); elGrupo.textContent = g; elGrupo.hidden = !g; }
    if (elEntrenEnfoque) elEntrenEnfoque.textContent = limpiarEnfoque(data.enfoque) || '—';
    const elCount = document.getElementById('entrenamientoCount');
    if (elCount) { const n = totalEjercicios(data); elCount.textContent = `${n} ${n === 1 ? 'ejercicio' : 'ejercicios'}`; }
    elEntrenLista.innerHTML = '';
    data.bloques.forEach((bloque, bi) => {
      const key = `${diaKey}:${bi}`;
      const sec = document.createElement('section'); sec.className = 'bloque' + (bloquesAbiertos.has(key) ? ' abierto' : '');
      sec.innerHTML = `<button type="button" class="bloque-header" aria-expanded="${bloquesAbiertos.has(key)}"><span class="bloque-titulo">${escaparHTML(bloque.titulo)}</span><span class="bloque-n">${bloque.ejercicios.length}</span>${ICONO_MAS}</button><div class="bloque-body"><div class="bloque-body-inner"><div class="bloque-lista"></div><div class="admin-edit-tools"><button type="button" class="admin-pencil-btn" data-add>＋ Agregar ejercicio</button><button type="button" class="admin-trash-btn" data-rename>Renombrar</button><button type="button" class="admin-trash-btn" data-del-bloque>Eliminar bloque</button></div></div></div>`;
      const lista = sec.querySelector('.bloque-lista');
      if (!bloque.ejercicios.length) lista.innerHTML = '<p class="bloque-vacio">Todavía no hay ejercicios en este bloque.</p>';
      let ultima = null, cont = lista;
      bloque.ejercicios.forEach((ej, idx) => {
        const sup = (ej.superserie || '').trim();
        if (sup !== ultima) {
          ultima = sup;
          if (sup) {
            const g = document.createElement('div'); g.className = 'superserie';
            g.innerHTML = `<div class="superserie-label">Superserie · ${escaparHTML(sup)}</div><div class="superserie-items"></div>`;
            lista.appendChild(g); cont = g.querySelector('.superserie-items');
          } else cont = lista;
        }
        cont.appendChild(crearEjercicio(diaKey, bi, idx, ej));
      });
      const header = sec.querySelector('.bloque-header');
      header.addEventListener('click', () => {
        const abierto = sec.classList.toggle('abierto');
        header.setAttribute('aria-expanded', abierto);
        if (abierto) bloquesAbiertos.add(key); else bloquesAbiertos.delete(key);
      });
      sec.querySelector('[data-add]')?.addEventListener('click', () => window.editarEjercicio(diaKey, bi, -1));
      sec.querySelector('[data-rename]')?.addEventListener('click', () => window.editarBloque(diaKey, bi));
      sec.querySelector('[data-del-bloque]')?.addEventListener('click', () => window.eliminarBloque(diaKey, bi));
      elEntrenLista.appendChild(sec);
    });
  };
  window.cargarResumenSemanalEntrenamiento = () => {
    if (!elEntrenScrollSemanal || !currentTraining) return; elEntrenScrollSemanal.innerHTML = '';
    DIAS.filter(k => currentTraining[k]).forEach(k => {
      const d = currentTraining[k];
      const card = document.createElement('article'); card.className = 'semana-card';
      const bloques = d.bloques.filter(b => b.ejercicios.length).map(b => {
        const items = b.ejercicios.map(e => { const s = formatearSeries(e.series); return `<li class="resumen-ejercicio-item"><span class="resumen-nombre">${escaparHTML(limpiarNombre(e.nombre))}</span>${s && s !== '-' ? `<span class="resumen-series">${escaparHTML(s)}</span>` : ''}</li>`; }).join('');
        return `<div class="resumen-bloque"><span class="resumen-bloque-titulo">${escaparHTML(b.titulo)}</span><ol class="resumen-lista">${items}</ol></div>`;
      }).join('') || '<p class="resumen-vacio">Sin ejercicios</p>';
      const sub = [(d.grupo || '').trim(), limpiarEnfoque(d.enfoque)].filter(Boolean).join(' · ');
      card.innerHTML = `<header class="semana-head"><span class="semana-dia">${escaparHTML(NOMBRES_DIA[k] || limpiarDia(d.dia))}</span><span class="semana-enfoque">${escaparHTML(sub)}</span></header>${bloques}`;
      elEntrenScrollSemanal.appendChild(card);
    });
  };
  trainingButtons.forEach(btn => btn.addEventListener('click', () => { trainingButtons.forEach(b => b.classList.remove('active')); btn.classList.add('active'); window.cargarDiaEntrenamiento(btn.getAttribute('data-day')); }));

  /* --- Nutrición: comidas que anota cada usuario --- */
  const nutritionButtons = document.querySelectorAll('#sec-nutricion .days-bar .day-btn');
  const elComidas = document.getElementById('comidasLista');
  const esPropio = () => currentTargetUserId === currentUser?.uid;
  const itemsDe = (dia, comida) => comidas?.[dia]?.[comida] || [];
  const nombreDe = it => it.nombre || it.alimento || '';
  // Lo anotado con la versión anterior (cantidad + unidad) se muestra como descripción.
  const descripcionDe = it => it.descripcion ?? (it.cantidad ? `${it.cantidad} ${it.unidad}` : '');
  const modalComida = document.getElementById('comidaModal');
  let comidaEditando = null;    // { dia, comida, id }
  function abrirComida(dia, comida, it) {
    comidaEditando = { dia, comida, id: it?.id || null };
    document.getElementById('comidaEyebrow').textContent = `${NOMBRES_DIA[dia]} · ${COMIDAS.find(([c]) => c === comida)[1]}`;
    document.getElementById('comidaHeading').textContent = it ? 'Editar comida' : 'Agregar comida';
    document.getElementById('comidaNombre').value = it ? nombreDe(it) : '';
    document.getElementById('comidaDesc').value = it ? descripcionDe(it) : '';
    modalComida.classList.add('active-modal');
  }
  document.getElementById('closeComidaModal')?.addEventListener('click', () => modalComida.classList.remove('active-modal'));
  modalComida?.addEventListener('click', e => { if (e.target === modalComida) modalComida.classList.remove('active-modal'); });
  document.getElementById('comidaForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!comidasCargadas) { alert('Todavía se están cargando tus comidas. Probá de nuevo en unos segundos.'); return; }
    const nombre = document.getElementById('comidaNombre').value.trim(); if (!nombre) return;
    const { dia, comida } = comidaEditando;
    const item = { id: comidaEditando.id || nuevoId(), nombre, descripcion: document.getElementById('comidaDesc').value.trim() };
    const lista = [...itemsDe(dia, comida)], pos = lista.findIndex(x => x.id === item.id);
    if (pos === -1) lista.push(item); else lista[pos] = item;
    const boton = e.submitter; if (boton) boton.disabled = true;
    if (await guardarComida(dia, comida, lista)) modalComida.classList.remove('active-modal');
    if (boton) boton.disabled = false;
  });

  async function guardarComida(dia, comida, lista) {
    if (!esPropio()) return;
    const estado = document.getElementById('comidasEstado');
    estado.textContent = 'Guardando…';
    try {
      await db.collection('comidas_usuario').doc(currentUser.uid).set(
        { dias: { [dia]: { [comida]: lista } }, updated_at: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      estado.textContent = 'Guardado';
      return true;
    } catch (e) { estado.textContent = 'No se pudo guardar'; informar(e, 'No se pudo guardar la comida.'); return false; }
  }

  // Arma las 6 comidas del día (una vez por día/usuario, así no se borra lo que se está escribiendo).
  window.cargarDiaNutricion = diaKey => {
    currentDayNutricion = diaKey; if (!elComidas) return;
    nutritionButtons.forEach(b => b.classList.toggle('active', b.getAttribute('data-day') === diaKey));
    document.getElementById('nutricionDiaTitulo').textContent = NOMBRES_DIA[diaKey];
    document.getElementById('comidasEstado').textContent = '';
    const aviso = document.getElementById('comidasAviso');
    aviso.hidden = esPropio();
    aviso.textContent = esPropio() ? '' : `Estás viendo lo que anotó ${currentTargetName}. Solo esa persona puede editarlo.`;
    elComidas.innerHTML = '';
    COMIDAS.forEach(([clave, nombre]) => {
      const sec = document.createElement('section');
      sec.className = 'bloque' + (bloquesComida.has(clave) ? ' abierto' : '');
      sec.dataset.comida = clave;
      sec.innerHTML = `<button type="button" class="bloque-header" aria-expanded="${bloquesComida.has(clave)}"><span class="bloque-titulo">${nombre}</span><span class="bloque-n">0</span>${ICONO_CHEVRON}</button>
        <div class="bloque-body"><div class="bloque-body-inner"><ul class="item-lista"></ul>${esPropio() ? '<button type="button" class="item-nuevo" data-add>＋ Agregar</button>' : ''}</div></div>`;
      const header = sec.querySelector('.bloque-header');
      header.addEventListener('click', () => {
        const abierto = sec.classList.toggle('abierto');
        header.setAttribute('aria-expanded', abierto);
        if (abierto) bloquesComida.add(clave); else bloquesComida.delete(clave);
      });
      sec.querySelector('[data-add]')?.addEventListener('click', () => abrirComida(diaKey, clave));
      elComidas.appendChild(sec);
    });
    window.pintarComidas();
  };

  window.pintarComidas = () => {
    elComidas?.querySelectorAll('.bloque').forEach(sec => {
      const clave = sec.dataset.comida, dia = currentDayNutricion, items = itemsDe(dia, clave);
      sec.querySelector('.bloque-n').textContent = items.length;
      const ul = sec.querySelector('.item-lista'); ul.innerHTML = '';
      if (!items.length) {
        const li = document.createElement('li'); li.className = 'item-vacio';
        li.textContent = errorComidas ? 'No se pudieron cargar las comidas.' : !comidasCargadas ? 'Cargando…' : 'Todavía no hay nada anotado.';
        ul.appendChild(li); return;
      }
      items.forEach(it => {
        const li = document.createElement('li'); li.className = 'item';
        li.innerHTML = `<div class="item-texto"><span class="item-nombre">${escaparHTML(nombreDe(it))}</span>${descripcionDe(it) ? `<span class="item-desc">${escaparHTML(descripcionDe(it))}</span>` : ''}</div>${esPropio() ? '<button type="button" data-edit aria-label="Editar">✎</button><button type="button" data-delete aria-label="Eliminar">✕</button>' : ''}`;
        li.querySelector('[data-edit]')?.addEventListener('click', () => abrirComida(dia, clave, it));
        li.querySelector('[data-delete]')?.addEventListener('click', () => {
          if (confirm(`¿Eliminar "${nombreDe(it)}"?`)) guardarComida(dia, clave, itemsDe(dia, clave).filter(x => x.id !== it.id));
        });
        ul.appendChild(li);
      });
    });
  };

  window.cargarResumenSemanalNutricion = () => {
    const wrap = document.getElementById('nutricionScrollSemanal'); if (!wrap) return; wrap.innerHTML = '';
    DIAS.forEach(k => {
      const bloques = COMIDAS.filter(([c]) => itemsDe(k, c).length).map(([c, nombre]) =>
        `<div class="resumen-bloque"><span class="resumen-bloque-titulo">${nombre}</span><ul class="resumen-lista">${itemsDe(k, c).map(it => `<li class="resumen-ejercicio-item"><div class="item-texto"><span class="item-nombre">${escaparHTML(nombreDe(it))}</span>${descripcionDe(it) ? `<span class="item-desc">${escaparHTML(descripcionDe(it))}</span>` : ''}</div></li>`).join('')}</ul></div>`
      ).join('') || '<p class="resumen-vacio">Sin comidas anotadas</p>';
      const card = document.createElement('article'); card.className = 'semana-card';
      card.innerHTML = `<header class="semana-head"><span class="semana-dia">${NOMBRES_DIA[k]}</span></header>${bloques}`;
      wrap.appendChild(card);
    });
  };
  nutritionButtons.forEach(btn => btn.addEventListener('click', () => window.cargarDiaNutricion(btn.getAttribute('data-day'))));

  iniciarControlesAdmin();
  document.querySelectorAll('[data-elegir-alumno]').forEach(b => b.addEventListener('click', abrirHojaUsuarios));

  inicializarContenidoGeneral();
  inicializarHabitosYProgreso();
}

/* ============================================================
   CONTENIDO GENERAL (igual para todos los usuarios)
   - Lista de compras (heladera / mueble, por tipo)
   - Ideas de comidas por categoría (foto, ingredientes y descripción)
   - Biblioteca de videos por grupo muscular
   Solo el administrador puede crear, editar o eliminar.
   Firestore: colección "contenido" (docs "ideas", "videos" y "compras") y "contenido_fotos".
   ============================================================ */
let contenidoIdeas = [];
let contenidoVideos = {};
let musculoActual = '';
let ideaActualId = null;
let editingIdeaId = null;
let editingVideoId = null;
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

async function cargarContenidoGeneral() {
  try {
    const [ideas, videos, compras] = await Promise.all([
      db.collection('contenido').doc('ideas').get(),
      db.collection('contenido').doc('videos').get(),
      db.collection('contenido').doc('compras').get()
    ]);
    contenidoCompras = compras.exists && Array.isArray(compras.data().items) ? compras.data().items : [];
    contenidoIdeas = ideas.exists && Array.isArray(ideas.data().items) ? ideas.data().items : [];
    const porGrupo = videos.exists ? videos.data().porGrupo : null;
    contenidoVideos = porGrupo && typeof porGrupo === 'object' ? porGrupo : {};
  } catch (error) {
    console.warn('No se pudo cargar el contenido general', error);
    contenidoIdeas = []; contenidoVideos = {}; contenidoCompras = [];
    if (currentProfile?.role === 'admin') informar(error, 'No se pudieron cargar las ideas y los videos.');
  }
  window.renderIdeas?.();
  window.renderCompras?.();
  if (musculoActual) window.renderVideosMusculo?.(musculoActual);
}
const guardarIdeas = () => db.collection('contenido').doc('ideas').set({ items: contenidoIdeas, updated_at: firebase.firestore.FieldValue.serverTimestamp() });
const guardarCompras = () => db.collection('contenido').doc('compras').set({ items: contenidoCompras, updated_at: firebase.firestore.FieldValue.serverTimestamp() });
const guardarVideos = () => db.collection('contenido').doc('videos').set({ porGrupo: contenidoVideos, updated_at: firebase.firestore.FieldValue.serverTimestamp() });

async function guardarFotoGeneral(file) {
  const dataUrl = await redimensionarImagen(file);
  if (dataUrl.length > 900000) throw new Error('La imagen es demasiado pesada. Probá con otra más chica.');
  const key = `foto_${Date.now()}`;
  await db.collection('contenido_fotos').doc(key).set({ dataUrl, created_at: firebase.firestore.FieldValue.serverTimestamp() });
  cacheImagenes.set(`general/${key}`, dataUrl);
  return key;
}
async function obtenerFotoGeneral(key) {
  if (!key) return '';
  const cacheKey = `general/${key}`;
  if (cacheImagenes.has(cacheKey)) return cacheImagenes.get(cacheKey);
  try {
    const snap = await db.collection('contenido_fotos').doc(key).get();
    const dataUrl = snap.exists ? snap.data().dataUrl : '';
    const ok = typeof dataUrl === 'string' && dataUrl.startsWith('data:image/') ? dataUrl : '';
    cacheImagenes.set(cacheKey, ok);
    return ok;
  } catch (err) { console.warn('No se pudo cargar la foto', err); return ''; }
}
function borrarFotoGeneral(key) {
  if (!key) return;
  cacheImagenes.delete(`general/${key}`);
  db.collection('contenido_fotos').doc(key).delete().catch(err => console.warn('No se pudo borrar la foto', err));
}

function inicializarContenidoGeneral() {
  const $ = id => document.getElementById(id);
  const sec = $('sec-nutricion');
  const vistaDia = sec?.querySelector('.view-single'), vistaIdea = sec?.querySelector('.view-idea'), vistaCategoria = sec?.querySelector('.view-categoria');
  const modalIdea = $('editIdeaModal'), modalVideo = $('editVideoModal');
  [['closeEditIdeaModal', modalIdea], ['closeEditVideoModal', modalVideo], ['closeCompraModal', $('compraModal')]].forEach(([id, modal]) => {
    $(id)?.addEventListener('click', () => modal.classList.remove('active-modal'));
    modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active-modal'); });
  });

  /* ---------- LISTA DE COMPRAS (general, la edita el administrador) ---------- */
  const tipoDe = it => TIPOS.some(([t]) => t === it.tipo) ? it.tipo : 'otros';
  window.renderCompras = () => {
    const wrap = $('comprasLista'); if (!wrap) return;
    wrap.innerHTML = '';
    TIPOS.forEach(([tipo, nombreTipo]) => {
      const items = contenidoCompras.filter(x => tipoDe(x) === tipo), clave = 'compras-' + tipo;
      const sec = document.createElement('section'); sec.className = 'bloque' + (bloquesComida.has(clave) ? ' abierto' : '');
      sec.dataset.tipo = tipo;
      sec.innerHTML = `<button type="button" class="bloque-header" aria-expanded="${bloquesComida.has(clave)}"><span class="bloque-titulo">${nombreTipo}</span><span class="bloque-n">${items.length}</span>${ICONO_CHEVRON}</button><div class="bloque-body"><div class="bloque-body-inner"><ul class="item-lista"></ul><div class="admin-edit-tools"><button type="button" class="admin-pencil-btn green" data-add>＋ Agregar producto</button></div></div></div>`;
      const header = sec.querySelector('.bloque-header'), ul = sec.querySelector('.item-lista');
      header.addEventListener('click', () => {
        const abierto = sec.classList.toggle('abierto');
        header.setAttribute('aria-expanded', abierto);
        if (abierto) bloquesComida.add(clave); else bloquesComida.delete(clave);
      });
      sec.querySelector('[data-add]').addEventListener('click', () => abrirProducto(null, tipo));
      if (!items.length) ul.innerHTML = '<li class="item-vacio">Todavía no hay productos.</li>';
      items.forEach(it => {
        const li = document.createElement('li'); li.className = 'item';
        li.innerHTML = `<div class="item-texto"><span class="item-nombre">${escaparHTML(it.nombre)}</span>${it.cantidad ? `<span class="item-desc">${escaparHTML(it.cantidad)}</span>` : ''}</div><button type="button" class="admin-only" data-edit aria-label="Editar">✎</button><button type="button" class="admin-only" data-delete aria-label="Eliminar">✕</button>`;
        li.querySelector('[data-edit]').addEventListener('click', () => abrirProducto(it.id));
        li.querySelector('[data-delete]').addEventListener('click', () => {
          if (confirm(`¿Eliminar "${it.nombre}" de la lista?`)) cambiarCompras(contenidoCompras.filter(x => x.id !== it.id));
        });
        ul.appendChild(li);
      });
      wrap.appendChild(sec);
    });
  };
  async function cambiarCompras(nueva) {
    const previa = contenidoCompras;
    try {
      exigirAdmin();
      contenidoCompras = nueva; window.renderCompras();
      await paso('guardar lista de compras', guardarCompras());
      return true;
    } catch (err) { contenidoCompras = previa; window.renderCompras(); informar(err); return false; }
  }
  const modalCompra = $('compraModal');
  let compraEditando = null;
  function abrirProducto(id, tipo) {
    const it = contenidoCompras.find(x => x.id === id);
    compraEditando = it ? it.id : null;
    $('compraHeading').textContent = it ? 'Editar producto' : 'Agregar producto';
    $('compraNombre').value = it?.nombre || '';
    $('compraCantidad').value = it?.cantidad || '';
    $('compraTipo').innerHTML = TIPOS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
    $('compraTipo').value = it ? tipoDe(it) : tipo;
    modalCompra.classList.add('active-modal');
  }
  $('compraForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const nombre = $('compraNombre').value.trim(); if (!nombre) return;
    const item = { id: compraEditando || nuevoId(), nombre, cantidad: $('compraCantidad').value.trim(), tipo: $('compraTipo').value };
    const nueva = [...contenidoCompras], pos = nueva.findIndex(x => x.id === item.id);
    if (pos === -1) nueva.push(item); else nueva[pos] = item;
    bloquesComida.add('compras-' + item.tipo);
    const boton = e.submitter; if (boton) boton.disabled = true;
    if (await cambiarCompras(nueva)) modalCompra.classList.remove('active-modal');
    if (boton) boton.disabled = false;
  });

  /* ---------- IDEAS DE COMIDAS (biblioteca por categoría) ---------- */
  const categoriaDe = idea => {
    const c = CATEGORIA_ANTERIOR[idea.categoria] || idea.categoria;
    return CATEGORIAS_IDEAS.some(([k]) => k === c) ? c : 'otras';
  };
  const categorias = () => contenidoIdeas.some(i => categoriaDe(i) === 'otras') ? [...CATEGORIAS_IDEAS, ['otras', 'Otras']] : CATEGORIAS_IDEAS;
  const nombreCategoria = c => (categorias().find(([k]) => k === c) || [, 'Ideas'])[1];

  window.renderIdeas = () => {
    const grid = $('ideasGrid'); if (!grid) return;
    grid.innerHTML = '';
    categorias().forEach(([clave, nombre], i) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'lib-tile'; btn.dataset.categoria = clave;
      btn.innerHTML = `<span class="lib-num">${numero(i + 1)}</span><span class="lib-name">${nombre}</span>`;
      btn.addEventListener('click', () => abrirCategoria(clave));
      grid.appendChild(btn);
    });
    if (categoriaIdeas) renderCategoria();
  };

  function renderCategoria() {
    const grid = $('categoriaGrid'); grid.innerHTML = '';
    $('categoriaTitulo').textContent = nombreCategoria(categoriaIdeas);
    const lista = contenidoIdeas.filter(i => categoriaDe(i) === categoriaIdeas);
    $('categoriaVacia').hidden = lista.length > 0;
    lista.forEach((idea, i) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'lib-tile idea-tile';
      btn.innerHTML = `<span class="idea-foto"></span><span class="lib-num">${numero(i + 1)}</span><span class="lib-name">${escaparHTML(idea.titulo)}</span>`;
      btn.addEventListener('click', () => abrirIdea(idea.id));
      grid.appendChild(btn);
      if (idea.imgKey) obtenerFotoGeneral(idea.imgKey).then(src => {
        if (!src) return;
        btn.querySelector('.idea-foto').style.backgroundImage = `linear-gradient(0deg, rgba(10,10,10,.88) 0%, rgba(10,10,10,.35) 55%, rgba(10,10,10,.15) 100%), url("${src}")`;
        btn.classList.add('con-foto');
      });
    });
  }

  function mostrarVista(vista) {
    [vistaDia, vistaCategoria, vistaIdea].forEach(v => v?.classList.toggle('hidden', v !== vista));
    window.scrollTo(0, 0);
  }
  function abrirCategoria(clave) { categoriaIdeas = clave; renderCategoria(); mostrarVista(vistaCategoria); }
  $('btnVolverCategoria')?.addEventListener('click', () => { categoriaIdeas = ''; mostrarVista(vistaDia); });
  $('btnAgregarIdea')?.addEventListener('click', () => abrirFormularioIdea(null));

  async function abrirIdea(id) {
    const idea = contenidoIdeas.find(x => x.id === id); if (!idea) return;
    ideaActualId = id;
    $('ideaTitulo').textContent = idea.titulo;
    $('ideaPreparacion').textContent = idea.preparacion || '';
    $('ideaDescripcion').textContent = idea.descripcion || '';
    $('ideaDescripcion').hidden = !idea.descripcion;
    const ing = idea.ingredientes || [];
    $('ideaCount').textContent = ing.length;
    const ul = $('ideaIngredientes'); ul.innerHTML = '';
    ing.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    const img = $('ideaImg'); img.alt = idea.titulo; img.removeAttribute('src'); img.style.display = 'none';
    mostrarVista(vistaIdea);
    const src = idea.imgKey ? await obtenerFotoGeneral(idea.imgKey) : '';
    if (src && ideaActualId === id) { img.src = src; img.style.display = 'block'; }
  }
  $('btnVolverIdea')?.addEventListener('click', () => { ideaActualId = null; if (categoriaIdeas) abrirCategoria(categoriaIdeas); else mostrarVista(vistaDia); });

  function abrirFormularioIdea(id) {
    try {
      exigirAdmin();
      editingIdeaId = id;
      const idea = id ? contenidoIdeas.find(x => x.id === id) : null;
      $('editIdeaHeading').textContent = idea ? 'Editar idea' : 'Agregar idea';
      $('editIdeaTitulo').value = idea?.titulo || '';
      const actual = idea ? categoriaDe(idea) : categoriaIdeas;
      $('editIdeaCategoria').innerHTML = CATEGORIAS_IDEAS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
      $('editIdeaCategoria').value = CATEGORIAS_IDEAS.some(([c]) => c === actual) ? actual : CATEGORIAS_IDEAS[0][0];
      $('editIdeaIngredientes').value = (idea?.ingredientes || []).join('\n');
      $('editIdeaPrep').value = idea?.preparacion || '';
      $('editIdeaDesc').value = idea?.descripcion || '';
      $('editIdeaImgFile').value = '';
      modalIdea.classList.add('active-modal');
    } catch (e) { informar(e); }
  }
  $('btnEditarIdea')?.addEventListener('click', () => abrirFormularioIdea(ideaActualId));
  $('btnEliminarIdea')?.addEventListener('click', async () => {
    try {
      exigirAdmin();
      const idea = contenidoIdeas.find(x => x.id === ideaActualId); if (!idea) return;
      if (!confirm(`¿Eliminar la idea "${idea.titulo}"?`)) return;
      contenidoIdeas = contenidoIdeas.filter(x => x.id !== idea.id);
      await guardarIdeas();
      borrarFotoGeneral(idea.imgKey);
      ideaActualId = null; categoriaIdeas = categoriaDe(idea);
      window.renderIdeas(); abrirCategoria(categoriaIdeas);
    } catch (err) { informar(err); }
  });
  $('editIdeaForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const boton = e.submitter; if (boton) boton.disabled = true;
    try {
      exigirAdmin();
      const datos = {
        titulo: $('editIdeaTitulo').value.trim(),
        categoria: $('editIdeaCategoria').value,
        ingredientes: $('editIdeaIngredientes').value.split('\n').map(x => x.trim()).filter(Boolean),
        descripcion: $('editIdeaDesc').value.trim(),
        preparacion: $('editIdeaPrep').value.trim()
      };
      const file = $('editIdeaImgFile').files[0];
      if (file && !file.type.startsWith('image/')) throw new Error('Seleccioná una imagen.');
      const nuevaFoto = file ? await paso('subir foto', guardarFotoGeneral(file)) : '';
      const previas = structuredClone(contenidoIdeas);
      let fotoVieja = '', id = editingIdeaId;
      if (id) {
        const idea = contenidoIdeas.find(x => x.id === id);
        fotoVieja = nuevaFoto ? idea.imgKey : '';
        Object.assign(idea, datos); if (nuevaFoto) idea.imgKey = nuevaFoto;
      } else {
        id = nuevoId();
        contenidoIdeas.push({ id, ...datos, imgKey: nuevaFoto });
      }
      try { await paso('guardar idea', guardarIdeas()); }
      catch (err) { contenidoIdeas = previas; throw err; }
      borrarFotoGeneral(fotoVieja);
      modalIdea.classList.remove('active-modal');
      categoriaIdeas = datos.categoria;
      window.renderIdeas();
      if (ideaActualId === id) abrirIdea(id); else abrirCategoria(datos.categoria);
    } catch (err) { informar(err); }
    finally { if (boton) boton.disabled = false; }
  });

  /* ---------- BIBLIOTECA DE VIDEOS ---------- */
  function verVideo(v, mini) {
    let d = $('visorVideo');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'visorVideo';
      d.addEventListener('close', () => { d.innerHTML = ''; });
      d.addEventListener('click', e => { if (e.target === d) d.close(); });
      document.body.appendChild(d);
    }
    d.innerHTML = `<div class="visor-top"><b>${escaparHTML(v.nombre)}</b><button type="button" aria-label="Cerrar">✕</button></div><div class="visor-caja">${videoEmbedHTML(v.url, true) || '<div class="video-vacio">No se pudo cargar el video.</div>'}</div>${v.descripcion ? `<p class="media-desc">${escaparHTML(v.descripcion)}</p>` : ''}`;
    d.querySelector('button').addEventListener('click', () => d.close());
    // Forma del video: se toma de la miniatura de Drive; YouTube es 16:9 (Shorts 9:16).
    const esDrive = /drive\.google\.com/.test(v.url || '');
    const ratio = esDrive && mini?.naturalHeight ? mini.naturalWidth / mini.naturalHeight : /\/shorts\//.test(v.url || '') ? 9 / 16 : 16 / 9;
    d.style.setProperty('--ratio', ratio);
    const caja = d.querySelector('.visor-caja');
    caja.classList.toggle('apaisado', ratio > 1);
    const grande = document.createElement('button');
    grande.type = 'button'; grande.className = 'visor-grande'; grande.textContent = '⛶ Pantalla completa';
    const salir = document.createElement('button');
    salir.type = 'button'; salir.className = 'visor-salir'; salir.textContent = '✕ Salir';
    caja.after(grande); caja.append(salir);
    grande.addEventListener('click', async () => {
      caja.classList.add('full'); // en iPhone alcanza con esto
      try { await caja.requestFullscreen(); if (ratio > 1) await screen.orientation.lock('landscape'); } catch {}
    });
    salir.addEventListener('click', () => {
      caja.classList.remove('full');
      if (document.fullscreenElement) document.exitFullscreen();
    });
    caja.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) caja.classList.remove('full'); });
    d.showModal();
    // Drive acomoda mal su reproductor en cajas chicas: se dibuja a 640 px de ancho y se achica.
    const marco = esDrive && caja.querySelector('iframe');
    if (marco) {
      const box = marco.parentElement;
      const ajustar = () => {
        const w = box.clientWidth, h = box.clientHeight;
        if (!w || !h) return;
        const base = Math.max(w, 640), escala = w / base;
        Object.assign(box.style, { position: 'relative', overflow: 'hidden' });
        Object.assign(marco.style, { position: 'absolute', top: '0', left: '0', width: base + 'px', height: h / escala + 'px', transformOrigin: '0 0', transform: `scale(${escala})` });
      };
      ajustar();
      new ResizeObserver(ajustar).observe(box);
    }
  }
  window.renderVideosMusculo = musculo => {
    musculoActual = musculo;
    const wrap = $('muscleVideosList'); if (!wrap) return;
    let buscar = $('buscarVideo');
    if (!buscar) {
      buscar = document.createElement('input'); buscar.id = 'buscarVideo'; buscar.type = 'search';
      buscar.placeholder = 'Buscar ejercicio'; buscar.setAttribute('aria-label', 'Buscar ejercicio');
      wrap.before(buscar);
      buscar.addEventListener('input', () => {
        const q = buscar.value.trim().toLowerCase();
        wrap.querySelectorAll('.media-card').forEach(c => { c.hidden = !c.dataset.nombre.includes(q); });
      });
    }
    buscar.value = '';
    wrap.innerHTML = '';
    const lista = contenidoVideos[musculo] || [];
    // Videos guardados sin identificador: se les asigna uno para poder editarlos.
    lista.forEach(v => { if (!v.id) v.id = nuevoId(); });
    buscar.hidden = lista.length < 6;
    if (!lista.length) wrap.innerHTML = '<p class="videos-vacio">Todavía no hay videos en este grupo muscular.</p>';
    lista.forEach(v => {
      const yt = (v.url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
      const dr = (v.url || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
      const foto = yt ? `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` : dr ? `https://drive.google.com/thumbnail?id=${dr[1]}&sz=w480` : '';
      const card = document.createElement('article'); card.className = 'media-card';
      card.dataset.nombre = (v.nombre || '').toLowerCase();
      card.innerHTML = `<button type="button" class="mini">${foto ? `<img src="${foto}" alt="" loading="lazy">` : ''}<span class="mini-play">▶</span></button><b class="mini-nombre">${escaparHTML(v.nombre)}</b>${v.descripcion ? `<p class="mini-desc">${escaparHTML(v.descripcion)}</p>` : ''}<div class="admin-edit-tools"><button type="button" class="admin-pencil-btn" data-edit>Editar</button><button type="button" class="admin-trash-btn" data-delete>Eliminar</button></div>`;
      card.querySelector('.mini img')?.addEventListener('error', e => e.target.remove());
      card.querySelector('.mini').addEventListener('click', () => verVideo(v, card.querySelector('.mini img')));
      card.querySelector('[data-edit]')?.addEventListener('click', () => abrirFormularioVideo(v));
      card.querySelector('[data-delete]')?.addEventListener('click', () => eliminarVideo(v.id));
      wrap.appendChild(card);
    });
  };


  let videoEditado = null;
  function abrirFormularioVideo(v) {
    try {
      exigirAdmin();
      editingVideoId = v ? v.id : null;
      videoEditado = v ? { ...v } : null;
      $('editVideoHeading').textContent = v ? 'Editar video' : 'Agregar video';
      $('editVideoGrupo').textContent = musculoActual;
      $('editVideoNombre').value = v?.nombre || '';
      $('editVideoLink').value = v?.url || '';
      $('editVideoDesc').value = v?.descripcion || '';
      modalVideo.classList.add('active-modal');
    } catch (e) { informar(e); }
  }
  $('btnAgregarVideo')?.addEventListener('click', () => abrirFormularioVideo(null));
  $('editVideoForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const boton = e.submitter; if (boton) boton.disabled = true;
    const previo = structuredClone(contenidoVideos);
    try {
      exigirAdmin();
      const nombre = $('editVideoNombre').value.trim(), url = $('editVideoLink').value.trim(), descripcion = $('editVideoDesc').value.trim();
      if (!/^https:\/\//i.test(url)) throw new Error('El enlace del video debe empezar con https://');
      const lista = contenidoVideos[musculoActual] = contenidoVideos[musculoActual] || [];
      // Se busca por identificador y, si cambió al recargar la lista, por nombre y enlace originales.
      const actual = videoEditado && (lista.find(x => editingVideoId && x.id === editingVideoId)
        || lista.find(x => x.nombre === videoEditado.nombre && x.url === videoEditado.url));
      if (actual) Object.assign(actual, { id: actual.id || nuevoId(), nombre, url, descripcion });
      else lista.push({ id: nuevoId(), nombre, url, descripcion });
      await paso('guardar video', guardarVideos());
      modalVideo.classList.remove('active-modal');
      window.renderVideosMusculo(musculoActual);
    } catch (err) { contenidoVideos = previo; informar(err); }
    finally { if (boton) boton.disabled = false; }
  });
  async function eliminarVideo(id) {
    const previo = structuredClone(contenidoVideos);
    try {
      exigirAdmin();
      const v = (contenidoVideos[musculoActual] || []).find(x => x.id === id); if (!v) return;
      if (!confirm(`¿Eliminar el video "${v.nombre}"?`)) return;
      contenidoVideos[musculoActual] = contenidoVideos[musculoActual].filter(x => x.id !== id);
      await paso('guardar videos', guardarVideos());
      window.renderVideosMusculo(musculoActual);
    } catch (err) { contenidoVideos = previo; informar(err); }
  }

  window.renderIdeas();
  window.renderCompras();
}

/* ============================================================
   HÁBITOS DEL INICIO (generales, los edita el administrador)
   y PROGRESO (cada usuario anota sus marcas; el admin edita grupos y ejercicios)
   ============================================================ */
const ICONOS_HABITO = {
  agua: ['Agua', 'M12 3c3.5 4.2 6 7.2 6 10.2a6 6 0 0 1-12 0C6 10.2 8.5 7.2 12 3z'],
  sueno: ['Sueño', 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'],
  comida: ['Comida', 'M3 11h18c0 5-4 8-9 8s-9-3-9-8zM9 7c0-1.2.9-1.8.9-3M14 7c0-1.2.9-1.8.9-3'],
  pesa: ['Pesa', 'M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11'],
  corazon: ['Corazón', 'M12 20s-8-4.6-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.500C20 15.400 12 20 12 20z'],
  rayo: ['Energía', 'M13 3L5 14h6l-1 7 8-11h-6z'],
  reloj: ['Reloj', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2'],
  estrella: ['Estrella', 'M12 3.500l2.600 5.300 5.900.900-4.200 4.100 1 5.800-5.300-2.800-5.300 2.800 1-5.800-4.200-4.100 5.900-.900z']
};
const HABITOS_DEFAULT = [
  { id: 'agua', nombre: 'Agua', descripcion: 'Hidratate durante el día', icono: 'agua' },
  { id: 'sueno', nombre: 'Sueño', descripcion: 'Descansá bien esta noche', icono: 'sueno' },
  { id: 'proteina', nombre: 'Comidas', descripcion: 'Seguí tu plan de hoy', icono: 'comida' },
  { id: 'entreno', nombre: 'Entreno', descripcion: 'Cumplí tu rutina', icono: 'pesa' }
];
const PROGRESO_DEFAULT = [
  ['Pierna', ['Sentadilla con barra', 'Prensa 45°', 'Peso muerto rumano', 'Hip thrust']],
  ['Espalda', ['Peso muerto', 'Jalón al pecho', 'Remo con barra']],
  ['Pecho', ['Press plano con barra', 'Press inclinado con mancuernas']],
  ['Hombros', ['Press militar', 'Vuelos laterales']],
  ['Bíceps', ['Curl con barra Z', 'Curl martillo']],
  ['Tríceps', ['Press francés', 'Extensión en polea']]
].map(([nombre, ejercicios], g) => ({ id: `g${g}`, nombre, ejercicios: ejercicios.map((n, e) => ({ id: `g${g}e${e}`, nombre: n })) }));
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

let habitos = structuredClone(HABITOS_DEFAULT);
let catalogo = structuredClone(PROGRESO_DEFAULT);
let extrasCargados = false;
let marcas = {}, marcasCargadas = false, errorMarcas = false, dejarDeEscucharMarcas = null;
let grupoActivo = '';
const ejerciciosAbiertos = new Set(), historialCompleto = new Set();

async function cargarExtras() {
  try {
    const [h, p] = await Promise.all([db.collection('contenido').doc('habitos').get(), db.collection('contenido').doc('progreso').get()]);
    habitos = h.exists && Array.isArray(h.data().items) ? h.data().items : structuredClone(HABITOS_DEFAULT);
    catalogo = p.exists && Array.isArray(p.data().grupos) ? p.data().grupos : structuredClone(PROGRESO_DEFAULT);
    extrasCargados = true;
  } catch (e) { console.warn('No se pudieron cargar los hábitos y ejercicios', e); }
  window.renderHabitos?.();
  window.renderProgreso?.();
}

function escucharMarcas(uid) {
  dejarDeEscucharMarcas?.(); dejarDeEscucharMarcas = null;
  marcas = {}; marcasCargadas = false; errorMarcas = false; historialCompleto.clear();
  window.renderProgreso?.();
  if (!uid) return;
  dejarDeEscucharMarcas = db.collection('progreso_usuario').doc(uid).onSnapshot({ includeMetadataChanges: true }, snap => {
    if (uid !== currentTargetUserId) return;
    const nuevas = limpiarMarcas(snap.exists ? snap.data().registros : {});
    const cargadas = marcasCargadas || snap.exists || !snap.metadata.fromCache;
    if (cargadas === marcasCargadas && JSON.stringify(nuevas) === JSON.stringify(marcas)) return;
    marcas = nuevas; marcasCargadas = cargadas;
    window.renderProgreso();
  }, error => {
    console.warn('No se pudo leer el progreso', error);
    if (uid !== currentTargetUserId) return;
    errorMarcas = true; window.renderProgreso();
  });
}

/* ---------- cálculos ---------- */
// Las marcas las escribe cada usuario: solo se aceptan números y fechas con formato válido.
function limpiarMarcas(registros) {
  return Object.fromEntries(Object.entries(registros || {}).map(([ej, lista]) => [ej, (Array.isArray(lista) ? lista : [])
    .map(r => ({ id: String(r?.id || ''), fecha: String(r?.fecha || ''), peso: Number(r?.peso), reps: Number(r?.reps) }))
    .filter(r => /^\d{4}-\d{2}-\d{2}$/.test(r.fecha) && r.peso > 0 && r.peso <= 1000 && r.reps >= 1 && r.reps <= 100)]));
}
const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${numero(d.getMonth() + 1)}-${numero(d.getDate())}`; };
const kg = n => `${String(Math.round(n * 100) / 100).replace('.', ',')} kg`;
const fechaCorta = f => f.split('-').reverse().join('/');
const porFecha = lista => [...lista].sort((a, b) => a.fecha.localeCompare(b.fecha));
const mejorMarca = lista => lista.reduce((m, r) => !m || r.peso > m.peso || (r.peso === m.peso && r.reps > m.reps) ? r : m, null);
function ultimos12Meses(lista) {
  const hoy = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - 11 + i, 1);
    const clave = `${d.getFullYear()}-${numero(d.getMonth() + 1)}`;
    return { i, mes: MESES[d.getMonth()], anio: d.getFullYear(), mejor: mejorMarca(lista.filter(r => r.fecha.startsWith(clave))) };
  });
}
// Curva suave que nunca "inventa" picos por encima o debajo de los datos (cúbica monótona).
function curva(p) {
  if (p.length < 2) return '';
  const d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0]));
  const m = p.map((_, i) => i === 0 ? d[0] : i === p.length - 1 ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]));
  return p.slice(1).reduce((s, q, i) => {
    const h = (q[0] - p[i][0]) / 3;
    return `${s}C${p[i][0] + h},${p[i][1] + m[i] * h} ${q[0] - h},${q[1] - m[i + 1] * h} ${q[0]},${q[1]}`;
  }, `M${p[0][0]},${p[0][1]}`);
}
function dibujarGrafico(caja, lista) {
  const ancho = Math.round(caja.clientWidth); if (!ancho) return;
  const alto = 200, izq = 36, der = 14, arriba = 24, abajo = 24;
  const meses = ultimos12Meses(lista), datos = meses.filter(m => m.mejor);
  if (!datos.length) { caja.innerHTML = '<p class="grafico-vacio">Tu curva aparece cuando cargues una marca de los últimos 12 meses.</p>'; return; }
  let min = Math.min(...datos.map(m => m.mejor.peso)), max = Math.max(...datos.map(m => m.mejor.peso));
  const margen = Math.max((max - min) * .2, max * .05, 1); min = Math.max(0, min - margen); max += margen;
  const x = i => izq + i * (ancho - izq - der) / 11, y = v => arriba + (max - v) / (max - min) * (alto - arriba - abajo);
  const pts = datos.map(m => [x(m.i), y(m.mejor.peso)]), linea = curva(pts), ult = datos[datos.length - 1];
  const grilla = [0, .5, 1].map(t => { const v = min + (max - min) * t; return `<line x1="${izq}" x2="${ancho - der}" y1="${y(v)}" y2="${y(v)}" class="g-grilla"/><text x="${izq - 6}" y="${y(v) + 3}" class="g-eje" text-anchor="end">${Math.round(v)}</text>`; }).join('');
  const ejeX = meses.filter(m => ancho >= 420 || m.i % 2 === 1).map(m => `<text x="${x(m.i)}" y="${alto - 6}" class="g-eje" text-anchor="middle">${m.mes}</text>`).join('');
  const base = alto - abajo;
  caja.innerHTML = `<svg width="${ancho}" height="${alto}" role="img" aria-label="Mejor peso por mes en los últimos 12 meses">
    <defs><linearGradient id="relleno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    ${grilla}${ejeX}
    ${linea ? `<path d="${linea}L${pts[pts.length - 1][0]},${base}L${pts[0][0]},${base}Z" fill="url(#relleno)"/><path d="${linea}" class="g-linea" pathLength="1"/>` : ''}
    ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" class="g-punto"/>`).join('')}
    <text x="${Math.min(x(ult.i), ancho - 2)}" y="${y(ult.mejor.peso) - 10}" class="g-valor" text-anchor="end">${kg(ult.mejor.peso)}</text>
  </svg><div class="g-tip" hidden></div>`;
  const svg = caja.querySelector('svg'), tip = caja.querySelector('.g-tip');
  const mostrar = e => {
    const px = e.clientX - svg.getBoundingClientRect().left;
    const m = datos.reduce((a, b) => Math.abs(x(b.i) - px) < Math.abs(x(a.i) - px) ? b : a);
    tip.hidden = false;
    tip.innerHTML = `<b>${kg(m.mejor.peso)} × ${m.mejor.reps}</b><span>${m.mes} ${m.anio}</span>`;
    tip.style.left = `${Math.min(Math.max(x(m.i), 52), ancho - 52)}px`; tip.style.top = `${Math.max(y(m.mejor.peso) - 52, 0)}px`;
  };
  svg.addEventListener('pointermove', mostrar); svg.addEventListener('pointerdown', mostrar);
  svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') tip.hidden = true; });
}
function chispa(lista) {
  const datos = ultimos12Meses(lista).filter(m => m.mejor);
  if (datos.length < 2) return '';
  const min = Math.min(...datos.map(m => m.mejor.peso)), max = Math.max(...datos.map(m => m.mejor.peso));
  return `<svg class="chispa" viewBox="0 0 60 26" aria-hidden="true"><path d="${curva(datos.map(m => [2 + m.i * 56 / 11, max === min ? 13 : 23 - (m.mejor.peso - min) / (max - min) * 20]))}"/></svg>`;
}

function inicializarHabitosYProgreso() {
  const $ = id => document.getElementById(id);
  const abrir = m => m.classList.add('active-modal'), cerrar = m => m.classList.remove('active-modal');
  [['closeHabitoModal', 'habitoModal'], ['closeNombreModal', 'nombreModal'], ['closeMarcaModal', 'marcaModal']].forEach(([b, id]) => {
    $(b)?.addEventListener('click', () => cerrar($(id)));
    $(id)?.addEventListener('click', e => { if (e.target === $(id)) cerrar($(id)); });
  });
  // Guarda contenido general (solo admin); si falla, vuelve a lo anterior.
  async function guardarExtra(doc, datos, deshacer, pintar) {
    try {
      exigirAdmin();
      if (!extrasCargados) throw new Error('Todavía no se cargó el contenido. Recargá la app y probá de nuevo.');
      pintar();
      await db.collection('contenido').doc(doc).set({ ...datos, updated_at: firebase.firestore.FieldValue.serverTimestamp() });
      return true;
    } catch (e) { deshacer(); pintar(); informar(e); return false; }
  }

  /* ---------- HÁBITOS ---------- */
  const claveHoy = () => `mh_habitos_${currentUser?.uid || ''}`;
  const leerHechos = () => { try { const r = JSON.parse(localStorage.getItem(claveHoy()) || '{}'); return r.fecha === hoyISO() && Array.isArray(r.hechos) ? r.hechos : []; } catch (e) { return []; } };
  let hechos = [];
  function contar() {
    const n = habitos.filter(h => hechos.includes(h.id)).length;
    $('habitosCount').textContent = `${n}/${habitos.length}`;
    $('habitosBar').style.width = `${habitos.length ? n / habitos.length * 100 : 0}%`;
  }
  window.renderHabitos = () => {
    const grid = $('habitosGrid'); if (!grid) return;
    hechos = leerHechos(); grid.innerHTML = '';
    habitos.forEach(h => {
      const caja = document.createElement('div'); caja.className = 'habito-caja';
      caja.innerHTML = `<button type="button" class="habito" aria-pressed="${hechos.includes(h.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${(ICONOS_HABITO[h.icono] || ICONOS_HABITO.estrella)[1]}"/></svg><b>${escaparHTML(h.nombre)}</b><small>${escaparHTML(h.descripcion)}</small></button><button type="button" class="suave admin-only">✎ Editar</button>`;
      const [marcar, editar] = caja.querySelectorAll('button');
      marcar.addEventListener('click', () => {
        hechos = hechos.includes(h.id) ? hechos.filter(x => x !== h.id) : [...hechos, h.id];
        marcar.setAttribute('aria-pressed', hechos.includes(h.id));
        try { localStorage.setItem(claveHoy(), JSON.stringify({ fecha: hoyISO(), hechos })); } catch (e) {}
        contar();
      });
      editar.addEventListener('click', () => abrirHabito(h));
      grid.appendChild(caja);
    });
    contar();
  };
  let habitoEditando = null;
  function abrirHabito(h) {
    habitoEditando = h?.id || null;
    $('habitoHeading').textContent = h ? 'Editar hábito' : 'Agregar hábito';
    $('habitoNombre').value = h?.nombre || ''; $('habitoDesc').value = h?.descripcion || '';
    $('habitoIcono').innerHTML = Object.entries(ICONOS_HABITO).map(([k, [t]]) => `<option value="${k}">${t}</option>`).join('');
    $('habitoIcono').value = h?.icono || 'estrella';
    $('habitoEliminar').hidden = !h;
    abrir($('habitoModal'));
  }
  async function cambiarHabitos(nuevos) {
    const previo = habitos; habitos = nuevos;
    if (await guardarExtra('habitos', { items: nuevos }, () => { habitos = previo; }, window.renderHabitos)) cerrar($('habitoModal'));
  }
  $('btnAgregarHabito')?.addEventListener('click', () => abrirHabito(null));
  $('habitoForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const h = { id: habitoEditando || nuevoId(), nombre: $('habitoNombre').value.trim(), descripcion: $('habitoDesc').value.trim(), icono: $('habitoIcono').value };
    if (!h.nombre) return;
    cambiarHabitos(habitoEditando ? habitos.map(x => x.id === h.id ? h : x) : [...habitos, h]);
  });
  $('habitoEliminar')?.addEventListener('click', () => { if (confirm('¿Eliminar este hábito?')) cambiarHabitos(habitos.filter(x => x.id !== habitoEditando)); });

  /* ---------- PROGRESO: grupos y ejercicios (admin) ---------- */
  async function cambiarCatalogo(nuevo) {
    const previo = catalogo; catalogo = nuevo;
    return guardarExtra('progreso', { grupos: nuevo }, () => { catalogo = previo; }, window.renderProgreso);
  }
  let alGuardarNombre = null;
  function pedirNombre(titulo, valor, guardar) {
    $('nombreHeading').textContent = titulo; $('nombreValor').value = valor; alGuardarNombre = guardar; abrir($('nombreModal'));
  }
  $('nombreForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const v = $('nombreValor').value.trim();
    if (v && await alGuardarNombre(v)) cerrar($('nombreModal'));
  });
  const enGrupo = (gid, cambio) => catalogo.map(g => g.id === gid ? cambio(g) : g);
  $('btnAgregarGrupo')?.addEventListener('click', () => pedirNombre('Agregar grupo muscular', '', nombre => {
    const id = nuevoId(); grupoActivo = id;
    return cambiarCatalogo([...catalogo, { id, nombre, ejercicios: [] }]);
  }));
  $('btnRenombrarGrupo')?.addEventListener('click', () => {
    const g = catalogo.find(x => x.id === grupoActivo); if (!g) return;
    pedirNombre('Renombrar grupo', g.nombre, nombre => cambiarCatalogo(enGrupo(g.id, x => ({ ...x, nombre }))));
  });
  $('btnEliminarGrupo')?.addEventListener('click', () => {
    const g = catalogo.find(x => x.id === grupoActivo); if (!g) return;
    if (confirm(`¿Eliminar "${g.nombre}" y sus ejercicios? Las marcas de ese grupo dejan de verse.`)) cambiarCatalogo(catalogo.filter(x => x.id !== g.id));
  });
  $('btnAgregarEjercicioProgreso')?.addEventListener('click', () => {
    const gid = grupoActivo; if (!gid) return;
    pedirNombre('Agregar ejercicio', '', nombre => cambiarCatalogo(enGrupo(gid, g => ({ ...g, ejercicios: [...g.ejercicios, { id: nuevoId(), nombre }] }))));
  });

  /* ---------- PROGRESO: marcas (cada usuario) ---------- */
  const propio = () => currentTargetUserId === currentUser?.uid;
  let marcaEditando = null;
  function abrirMarca(ej, r) {
    marcaEditando = { ej, id: r?.id || null };
    $('marcaEjercicio').textContent = ej.nombre;
    $('marcaHeading').textContent = r ? 'Editar marca' : 'Registrar marca';
    $('marcaPeso').value = r?.peso ?? ''; $('marcaReps').value = r?.reps ?? '';
    $('marcaFecha').max = hoyISO(); $('marcaFecha').value = r?.fecha || hoyISO();
    abrir($('marcaModal'));
  }
  async function guardarMarcas(ejId, lista) {
    try {
      if (!propio()) return false;
      await db.collection('progreso_usuario').doc(currentUser.uid).set({ registros: { [ejId]: lista }, updated_at: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      return true;
    } catch (e) { informar(e, 'No se pudo guardar la marca.'); return false; }
  }
  $('marcaForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!marcasCargadas) { alert('Todavía se están cargando tus marcas. Probá de nuevo en unos segundos.'); return; }
    const { ej } = marcaEditando;
    const r = { id: marcaEditando.id || nuevoId(), fecha: $('marcaFecha').value, peso: Number($('marcaPeso').value), reps: Number($('marcaReps').value) };
    if (!r.fecha || !(r.peso > 0) || !(r.reps >= 1)) return;
    const otras = (marcas[ej.id] || []).filter(x => x.id !== r.id), antes = mejorMarca(otras);
    const boton = e.submitter; if (boton) boton.disabled = true;
    if (await guardarMarcas(ej.id, [...otras, r])) {
      cerrar($('marcaModal'));
      mostrarToast(antes && r.peso > antes.peso ? `🏆 ¡Nuevo PR! ${kg(r.peso)} × ${r.reps}` : 'Marca guardada');
    }
    if (boton) boton.disabled = false;
  });

  const observador = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => dibujarGrafico(e.target, e.target._lista))) : null;
  function tarjetaEjercicio(ej) {
    const lista = porFecha(marcas[ej.id] || []), pr = mejorMarca(lista);
    const card = document.createElement('section'); card.className = 'bloque ej' + (ejerciciosAbiertos.has(ej.id) ? ' abierto' : ''); card.dataset.ej = ej.id;
    const mejora = pr ? pr.peso - lista[0].peso : 0;
    const porReps = [...new Set(lista.map(r => r.reps))].sort((a, b) => a - b).map(n => `<li><span>${n} ${n === 1 ? 'rep' : 'reps'}</span><b>${kg(mejorMarca(lista.filter(r => r.reps === n)).peso)}</b></li>`).join('');
    const orden = [...lista].reverse(), visibles = historialCompleto.has(ej.id) ? orden : orden.slice(0, 4);
    card.innerHTML = `<button type="button" class="bloque-header" aria-expanded="${ejerciciosAbiertos.has(ej.id)}"><span class="ej-titulo"><span class="bloque-titulo">${escaparHTML(ej.nombre)}</span><span class="ej-sub">${pr ? `PR ${kg(pr.peso)} × ${pr.reps}` : 'Sin marcas todavía'}</span></span>${chispa(lista)}${ICONO_CHEVRON}</button>
      <div class="bloque-body"><div class="bloque-body-inner">
        ${pr ? `<div class="pr"><span class="pr-label">Tu PR</span><strong>${kg(pr.peso)}</strong><span>${pr.reps} ${pr.reps === 1 ? 'repetición' : 'repeticiones'} · ${fechaCorta(pr.fecha)}</span>${mejora > 0 ? `<em>▲ +${kg(mejora)} desde tu primera marca</em>` : ''}</div>
          <div class="grafico"></div><ul class="por-reps">${porReps}</ul>` : ''}
        ${currentTargetUserId && propio() ? '<button type="button" class="registrar">＋ Registrar marca</button>' : ''}
        ${pr ? `<ul class="item-lista historial">${visibles.map(r => `<li class="item" data-id="${escaparHTML(r.id)}"><span class="item-nombre">${fechaCorta(r.fecha)}</span><span class="item-cant">${kg(r.peso)} × ${escaparHTML(r.reps)}</span>${propio() ? '<button type="button" data-edit aria-label="Editar">✎</button><button type="button" data-delete aria-label="Eliminar">✕</button>' : ''}</li>`).join('')}</ul>` : ''}
        ${orden.length > 4 ? `<button type="button" class="suave" data-todo>${historialCompleto.has(ej.id) ? 'Ver menos' : `Ver todas (${orden.length})`}</button>` : ''}
        <div class="admin-edit-tools"><button type="button" class="admin-trash-btn" data-renombrar>Renombrar ejercicio</button><button type="button" class="admin-trash-btn" data-quitar>Quitar ejercicio</button></div>
      </div></div>`;
    const header = card.querySelector('.bloque-header');
    header.addEventListener('click', () => {
      const abierto = card.classList.toggle('abierto'); header.setAttribute('aria-expanded', abierto);
      if (abierto) ejerciciosAbiertos.add(ej.id); else ejerciciosAbiertos.delete(ej.id);
    });
    const graf = card.querySelector('.grafico');
    if (graf) { graf._lista = lista; if (observador) observador.observe(graf); else requestAnimationFrame(() => dibujarGrafico(graf, lista)); }
    card.querySelector('.registrar')?.addEventListener('click', () => abrirMarca(ej));
    card.querySelectorAll('.historial .item').forEach(li => {
      const r = lista.find(x => x.id === li.dataset.id);
      li.querySelector('[data-edit]')?.addEventListener('click', () => abrirMarca(ej, r));
      li.querySelector('[data-delete]')?.addEventListener('click', () => { if (confirm('¿Eliminar esta marca?')) guardarMarcas(ej.id, lista.filter(x => x.id !== r.id)); });
    });
    card.querySelector('[data-todo]')?.addEventListener('click', () => { historialCompleto.has(ej.id) ? historialCompleto.delete(ej.id) : historialCompleto.add(ej.id); window.renderProgreso(); });
    card.querySelector('[data-renombrar]').addEventListener('click', () => pedirNombre('Renombrar ejercicio', ej.nombre, nombre => cambiarCatalogo(enGrupo(grupoActivo, g => ({ ...g, ejercicios: g.ejercicios.map(x => x.id === ej.id ? { ...x, nombre } : x) })))));
    card.querySelector('[data-quitar]').addEventListener('click', () => { if (confirm(`¿Quitar "${ej.nombre}"? Sus marcas dejan de verse.`)) cambiarCatalogo(enGrupo(grupoActivo, g => ({ ...g, ejercicios: g.ejercicios.filter(x => x.id !== ej.id) }))); });
    return card;
  }

  window.renderProgreso = () => {
    const wrap = $('progresoLista'); if (!wrap) return;
    observador?.disconnect();
    if (!catalogo.some(g => g.id === grupoActivo)) grupoActivo = catalogo[0]?.id || '';
    const listas = catalogo.flatMap(g => g.ejercicios).map(e => porFecha(marcas[e.id] || [])).filter(l => l.length);
    const mes = hoyISO().slice(0, 7);
    $('statEjercicios').textContent = listas.length;
    $('statMes').textContent = listas.flat().filter(r => r.fecha.startsWith(mes)).length;
    $('statMejora').textContent = `+${String(Math.round(listas.reduce((s, l) => s + Math.max(0, mejorMarca(l).peso - l[0].peso), 0) * 10) / 10).replace('.', ',')}`;
    $('progresoStats').hidden = !currentTargetUserId;
    const aviso = $('progresoAviso');
    aviso.textContent = errorMarcas ? 'No se pudieron cargar las marcas. Revisá las reglas de Firebase.' : !currentTargetUserId ? 'Elegí un alumno para ver sus marcas. Los grupos y ejercicios los podés editar acá.' : !propio() ? `Estás viendo las marcas de ${currentTargetName}.` : '';
    aviso.hidden = !aviso.textContent;
    const chips = $('progresoGrupos'); chips.innerHTML = '';
    catalogo.forEach(g => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (g.id === grupoActivo ? ' activo' : ''); b.textContent = g.nombre;
      b.setAttribute('aria-pressed', g.id === grupoActivo);
      b.addEventListener('click', () => { grupoActivo = g.id; window.renderProgreso(); });
      chips.appendChild(b);
    });
    wrap.innerHTML = '';
    const ejercicios = catalogo.find(g => g.id === grupoActivo)?.ejercicios || [];
    if (!ejercicios.length) wrap.innerHTML = '<p class="ideas-vacio">Todavía no hay ejercicios en este grupo.</p>';
    ejercicios.forEach(e => wrap.appendChild(tarjetaEjercicio(e)));
  };

  window.renderHabitos();
  window.renderProgreso();
}

/* ---------- ARRANQUE ---------- */
// La sesión se cierra recién después de una hora sin usar la app (cambiar de pestaña no la cierra).
const CLAVE_ACTIVIDAD = 'mh_ultima_actividad', MAX_INACTIVO = 60 * 60 * 1000;
let actividadMemoria = 0;
function ultimaActividad() { try { return Number(localStorage.getItem(CLAVE_ACTIVIDAD)) || actividadMemoria; } catch { return actividadMemoria; } }
function marcarActividad() { actividadMemoria = Date.now(); try { localStorage.setItem(CLAVE_ACTIVIDAD, actividadMemoria); } catch {} }
const sesionVencida = () => ultimaActividad() > 0 && Date.now() - ultimaActividad() > MAX_INACTIVO;
async function cerrarPorInactividad() {
  document.getElementById('auth-screen').style.display = 'flex';
  try { await auth.signOut(); } finally { location.reload(); }
}
function controlarInactividad() {
  const revisar = () => { if (auth.currentUser && sesionVencida()) { cerrarPorInactividad(); return true; } return false; };
  const usar = () => { if (auth.currentUser && !revisar()) marcarActividad(); };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(t => document.addEventListener(t, usar, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') revisar(); });
  setInterval(revisar, 30000);
}
async function iniciarAplicacion() {
  inicializarInterfaz();
  const authScreen = document.getElementById('auth-screen');
  if (!firebaseReady) { authScreen.style.display = 'flex'; return; }
  authScreen.style.display = 'none'; // evita el parpadeo del login si ya hay sesión
  try { await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); }
  catch (e) { console.warn('No se pudo fijar la persistencia de sesión', e); }
  controlarInactividad();
  auth.onAuthStateChanged(async user => {
    if (user) {
      if (sesionVencida()) return cerrarPorInactividad();
      marcarActividad();
      try { await cargarPerfilYAplicacion(user); }
      catch (err) { authScreen.style.display = 'flex'; informar(err, 'No se pudo cargar tu perfil o tu plan. Revisá que hayas pegado las reglas de Firestore.'); }
    } else {
      currentUser = null; currentProfile = null;
      document.body.classList.remove('is-admin');
      authScreen.style.display = 'flex';
    }
  });
}
document.addEventListener('DOMContentLoaded', iniciarAplicacion);
