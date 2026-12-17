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

const planNutricionalDefault = {
  lun: {
    dia: "[ LUN ]",
    titulo: "Pollo con Arroz",
    imgKey: "",
    ingredientes: ["Pechuga de pollo (200g)", "Arroz integral (80g)", "Verduras salteadas", "Aceite de oliva"],
    preparacion: "Cocinar la pechuga a la plancha con especias al gusto. Hervir el arroz integral con una pizca de sal y saltear las verduras a fuego medio antes de integrar todo."
  },
  mar: {
    dia: "[ MAR ]",
    titulo: "Carne Magra con Papas",
    imgKey: "",
    ingredientes: ["Bife magro (250g)", "Papas al horno (200g)", "Romero y orégano", "Aceite de oliva"],
    preparacion: "Dorar el bife a fuego fuerte. Cortar las papas en cubos, condimentar con romero y hornear a 200°C hasta que estén doradas."
  },
  mie: {
    dia: "[ MIÉ ]",
    titulo: "Merluza con Vegetales",
    imgKey: "",
    ingredientes: ["Filete de merluza (250g)", "Zapallito y zanahoria", "Jugo de limón", "Pimienta y sal"],
    preparacion: "Cocinar la merluza al horno con un chorrito de limón. Acompañar con vegetales al vapor."
  },
  jue: {
    dia: "[ JUE ]",
    titulo: "Omelette de Espinaca",
    imgKey: "",
    ingredientes: ["3 huevos enteros / 2 claras", "Espinaca fresca (100g)", "Queso magro (50g)"],
    preparacion: "Batir huevos, agregar la espinaca salteada y cocinar en sartén antihaderente agregando el queso al final."
  },
  vie: {
    dia: "[ VIE ]",
    titulo: "Solomillo con Batata",
    imgKey: "",
    ingredientes: ["Solomillo de cerdo (200g)", "Batata asada (180g)", "Pimentón dulce"],
    preparacion: "Sellar el solomillo en la plancha y acompañar con rodajas de batata doradas al horno."
  },
  sab: {
    dia: "[ SÁB ]",
    titulo: "Pizza Proteica de Avena",
    imgKey: "",
    ingredientes: ["Harina de avena (60g)", "2 claras de huevo", "Salsa de tomate", "Queso port salut magro"],
    preparacion: "Mezclar avena y claras, dorar en sartén, colocar salsa, queso y derretir a fuego lento."
  },
  dom: {
    dia: "[ DOM ]",
    titulo: "Ensalada de Atún",
    imgKey: "",
    ingredientes: ["1 lata de atún al natural", "1 huevo duro", "Lechuga, tomate y choclo"],
    preparacion: "Mezclar vegetales frescos con el atún escurrido y el huevo picado. Aderezar con aceite de oliva."
  }
};


const DIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

let currentUser = null;
let currentProfile = null;
let currentTargetUserId = null;
let currentTargetEmail = null;
let currentTargetName = '';
let adminUsuarios = [];
let guardadoPendiente = Promise.resolve();
let currentTraining = null;
let currentNutrition = null;
let currentDayEntrenamiento = 'lun';
let currentDayNutricion = 'lun';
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
  const editNutri = document.getElementById('btnEditarNutricionDirecto');
  if (editNutri) editNutri.style.display = isAdmin ? '' : 'none';
}

/* ---------- VIDEOS (por enlace) ---------- */
function videoEmbedHTML(url, autoplay = false) {
  url = (url || '').trim();
  if (!/^https:\/\//i.test(url)) return '';
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `<div class="video-box"><iframe src="https://www.youtube.com/embed/${yt[1]}${autoplay ? '?autoplay=1' : ''}" title="Video del ejercicio" allow="autoplay; fullscreen" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
  const dr = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (dr) return `<div class="video-box"><iframe src="https://drive.google.com/file/d/${dr[1]}/preview" title="Video del ejercicio" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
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
async function guardarImagen(key, file) {
  if (!currentTargetUserId) throw new Error('No hay un usuario seleccionado para asignar la foto.');
  const dataUrl = await redimensionarImagen(file);
  if (dataUrl.length > 900000) throw new Error('La imagen es demasiado pesada. Probá con otra más chica.');
  await db.collection('user_plans').doc(currentTargetUserId).collection('media').doc(key).set({ dataUrl, created_at: firebase.firestore.FieldValue.serverTimestamp() });
  cacheImagenes.set(`${currentTargetUserId}/${key}`, dataUrl);
  return key;
}
async function obtenerURLArchivo(key) {
  if (!key || !currentTargetUserId) return '';
  const cacheKey = `${currentTargetUserId}/${key}`;
  if (cacheImagenes.has(cacheKey)) return cacheImagenes.get(cacheKey);
  try {
    const snap = await db.collection('user_plans').doc(currentTargetUserId).collection('media').doc(key).get();
    const dataUrl = snap.exists ? snap.data().dataUrl : '';
    const ok = typeof dataUrl === 'string' && dataUrl.startsWith('data:image/') ? dataUrl : '';
    cacheImagenes.set(cacheKey, ok);
    return ok;
  } catch (err) { console.warn('No se pudo cargar la foto', err); return ''; }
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
  const uid = currentTargetUserId, training = currentTraining, nutrition = currentNutrition;
  estadoGuardado('saving');
  const p = db.collection('user_plans').doc(uid).set({ training, nutrition, updated_at: firebase.firestore.FieldValue.serverTimestamp() });
  guardadoPendiente = p.catch(() => {});
  try { await p; if (uid === currentTargetUserId) estadoGuardado('saved'); }
  catch (e) { estadoGuardado('error'); throw e; }
}
async function cargarPlanUsuario(userId, email, nombre) {
  currentTargetUserId = userId;
  currentTargetEmail = email;
  currentTargetName = nombre || (email || '').split('@')[0];
  const snap = await paso('leer plan', db.collection('user_plans').doc(userId).get());
  if (!snap.exists) {
    // Sin plan guardado: se muestra el plan por defecto y NO se escribe nada.
    // El documento se crea recién cuando el administrador lo edita y guarda.
    currentTraining = structuredClone(planEntrenamientoDefault);
    currentNutrition = structuredClone(planNutricionalDefault);
  } else {
    const data = snap.data();
    currentTraining = data.training && Object.keys(data.training).length ? data.training : structuredClone(planEntrenamientoDefault);
    currentNutrition = data.nutrition && Object.keys(data.nutrition).length ? data.nutrition : structuredClone(planNutricionalDefault);
  }
  normalizarEntrenamiento(currentTraining);
  bloquesAbiertos.clear(); diasIniciados.clear();
  estadoGuardado('saved');
  actualizarUIAdmin();
  await refrescarPlanes();
}
async function refrescarPlanes() {
  window.cargarTiraDiasEntrenamiento?.();
  await window.cargarDiaEntrenamiento(currentDayEntrenamiento);
  window.cargarResumenSemanalEntrenamiento();
  await window.cargarDiaNutricion(currentDayNutricion);
  await window.cargarResumenSemanalNutricion();
}
async function cargarPerfilYAplicacion(authUser) {
  currentUser = authUser;
  const ref = db.collection('profiles').doc(authUser.uid);
  const email = (authUser.email || '').toLowerCase();
  // Se crea el perfil solo si no existe (transacción: evita escrituras repetidas si la página carga dos veces).
  await paso('crear perfil', db.runTransaction(async tx => {
    const actual = await tx.get(ref);
    if (!actual.exists) {
      tx.set(ref, { email, display_name: email.split('@')[0], role: 'user', created_at: firebase.firestore.FieldValue.serverTimestamp() });
    }
  }));
  const snap = await paso('leer perfil', ref.get());
  currentProfile = { id: authUser.uid, ...snap.data() };
  verificarAdmin();
  document.getElementById('auth-screen').style.display = 'none';
  document.querySelectorAll('.app-section').forEach(s => s.classList.remove('active'));
  document.getElementById('sec-inicio')?.classList.add('active');
  if (currentProfile.role === 'admin') await cargarListaUsuarios();
  await cargarPlanUsuario(authUser.uid, authUser.email, '');
  await cargarContenidoGeneral();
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
  const propio = currentTargetUserId === currentUser?.uid;
  const nombre = propio ? 'Mi plan' : currentTargetName;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('abName', nombre); set('abAvatar', propio ? 'YO' : iniciales(currentTargetName));
  set('admCurName', nombre); set('admCurAvatar', propio ? 'YO' : iniciales(currentTargetName));
  set('admCurEmail', propio ? (currentUser?.email || '') : (currentTargetEmail || ''));
  document.querySelectorAll('.adm-user').forEach(el => el.classList.toggle('selected', el.dataset.uid === currentTargetUserId));
}
function renderUsuarios(wrap, filtro = '') {
  if (!wrap) return;
  const q = filtro.trim().toLowerCase();
  const items = [{ id: currentUser.uid, email: currentUser.email, display_name: 'Mi plan', propio: true },
    ...adminUsuarios].filter(u => !q || `${u.display_name || ''} ${u.email || ''}`.toLowerCase().includes(q));
  wrap.innerHTML = '';
  if (!items.length) { const p = document.createElement('p'); p.className = 'adm-empty'; p.textContent = q ? 'No hay alumnos que coincidan.' : 'Todavía no hay alumnos registrados.'; wrap.appendChild(p); return; }
  items.forEach(u => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'adm-user'; btn.dataset.uid = u.id;
    if (u.id === currentTargetUserId) btn.classList.add('selected');
    const av = document.createElement('span'); av.className = 'adm-avatar'; av.textContent = u.propio ? 'YO' : iniciales(u.display_name || u.email);
    const info = document.createElement('span'); info.className = 'adm-user-info';
    const n = document.createElement('b'); n.textContent = u.display_name || (u.email || '').split('@')[0];
    const m = document.createElement('small'); m.textContent = u.email || '';
    info.append(n, m);
    const ok = document.createElement('span'); ok.className = 'adm-check'; ok.textContent = '✓';
    btn.append(av, info, ok);
    btn.addEventListener('click', () => seleccionarUsuario(u));
    wrap.appendChild(btn);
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
    await cargarPlanUsuario(u.id, u.email, u.propio ? '' : (u.display_name || (u.email || '').split('@')[0]));
    cerrarHojaUsuarios();
    mostrarToast(u.propio ? 'Volviste a tu plan' : `Editando a ${currentTargetName}`);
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
async function cargarListaUsuarios() {
  const wrap = document.getElementById('adminUsersList');
  if (!wrap) return;
  wrap.innerHTML = '<p class="adm-empty">Cargando alumnos…</p>';
  let snap;
  try { snap = await paso('listar usuarios', db.collection('profiles').orderBy('email').get()); }
  catch (error) { wrap.innerHTML = '<p class="adm-empty">No se pudieron cargar los alumnos.</p>'; throw error; }
  adminUsuarios = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.role !== 'admin');
  renderTodasLasListas();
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
        const single = target.querySelector('.view-single'), full = target.querySelector('.view-full'), muscle = target.querySelector('.view-muscle-videos'), idea = target.querySelector('.view-idea');
        if (single) single.classList.remove('hidden'); if (full) full.classList.add('hidden'); if (muscle) muscle.classList.add('hidden'); if (idea) idea.classList.add('hidden');
      }
      cerrarMenu();
    });
  });
  document.querySelectorAll('.btn-ver-completo').forEach(btn => btn.addEventListener('click', () => {
    const parent = btn.closest('.app-section'), single = parent.querySelector('.view-single'), full = parent.querySelector('.view-full');
    if (single && full) { single.classList.add('hidden'); full.classList.remove('hidden'); }
  }));
  document.querySelectorAll('.btn-volver').forEach(btn => btn.addEventListener('click', () => {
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

  /* --- Edición de nutrición --- */
  const editNutriModal = document.getElementById('editNutriModal');
  document.getElementById('closeEditNutriModal')?.addEventListener('click', () => editNutriModal.classList.remove('active-modal'));
  editNutriModal?.addEventListener('click', e => { if (e.target === editNutriModal) editNutriModal.classList.remove('active-modal'); });
  document.getElementById('btnEditarNutricionDirecto')?.addEventListener('click', () => {
    try {
      exigirAdmin(); const data = currentNutrition[currentDayNutricion];
      document.getElementById('editNutriTitulo').value = data.titulo;
      document.getElementById('editNutriPrep').value = data.preparacion;
      document.getElementById('editNutriIngredientes').value = (data.ingredientes || []).join('\n');
      document.getElementById('editNutriImgFile').value = '';
      editNutriModal.classList.add('active-modal');
    } catch (e) { informar(e); }
  });
  document.getElementById('editNutriForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      exigirAdmin(); const data = currentNutrition[currentDayNutricion];
      data.titulo = document.getElementById('editNutriTitulo').value.trim();
      data.preparacion = document.getElementById('editNutriPrep').value.trim();
      data.ingredientes = document.getElementById('editNutriIngredientes').value.split('\n').map(x => x.trim()).filter(Boolean);
      const file = document.getElementById('editNutriImgFile').files[0];
      if (file) { if (!file.type.startsWith('image/')) throw new Error('Seleccioná una imagen.'); data.imgKey = await guardarImagen(`foto_${Date.now()}`, file); }
      await guardarBaseDatosNube(); await window.cargarDiaNutricion(currentDayNutricion); await window.cargarResumenSemanalNutricion();
      editNutriModal.classList.remove('active-modal');
    } catch (err) { informar(err); }
  });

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

  /* --- Nutrición: render --- */
  const nutritionButtons = document.querySelectorAll('#sec-nutricion .days-bar .day-btn');
  const elDiaTitulo = document.getElementById('nutricionDiaTitulo'), elPlatoTitulo = document.getElementById('nutricionPlatoTitulo'), elImg = document.getElementById('nutricionImg'), elIngredientes = document.getElementById('nutricionIngredientes'), elPreparacion = document.getElementById('nutricionPreparacion');
  window.cargarDiaNutricion = async diaKey => {
    currentDayNutricion = diaKey; const data = currentNutrition?.[diaKey]; if (!data) return;
    if (elDiaTitulo) elDiaTitulo.textContent = NOMBRES_DIA[diaKey] || limpiarDia(data.dia); if (elPlatoTitulo) elPlatoTitulo.textContent = data.titulo;
    if (elImg) { const src = data.imgKey ? await obtenerURLArchivo(data.imgKey) : ''; elImg.src = src; elImg.style.display = src ? 'block' : 'none'; elImg.alt = data.titulo; }
    if (elPreparacion) elPreparacion.textContent = data.preparacion;
    const elCount = document.getElementById('nutricionCount'); if (elCount) elCount.textContent = (data.ingredientes || []).length;
    if (elIngredientes) { elIngredientes.innerHTML = ''; (data.ingredientes || []).forEach(item => { const li = document.createElement('li'); li.textContent = item; elIngredientes.appendChild(li); }); }
  };
  window.cargarResumenSemanalNutricion = async () => {
    const wrap = document.getElementById('nutricionScrollSemanal'); if (!wrap || !currentNutrition) return; wrap.innerHTML = '';
    for (const k of DIAS.filter(k => currentNutrition[k])) {
      const d = currentNutrition[k];
      const card = document.createElement('article'); card.className = 'semana-card';
      const src = d.imgKey ? await obtenerURLArchivo(d.imgKey) : '';
      const img = src ? `<img src="${src}" alt="${escaparHTML(d.titulo)}" class="thumb-img">` : '';
      const chips = (d.ingredientes || []).map(i => `<li>${escaparHTML(i)}</li>`).join('');
      card.innerHTML = `<div class="semana-row"><div class="semana-thumb">${img}</div><div class="semana-titulo"><span class="semana-dia">${escaparHTML(NOMBRES_DIA[k] || limpiarDia(d.dia))}</span><h3 class="semana-plato">${escaparHTML(d.titulo)}</h3></div></div>${chips ? `<ul class="chips">${chips}</ul>` : ''}<p class="comida-text">${escaparHTML(d.preparacion)}</p>`;
      wrap.appendChild(card);
    }
  };
  nutritionButtons.forEach(btn => btn.addEventListener('click', () => { nutritionButtons.forEach(b => b.classList.remove('active')); btn.classList.add('active'); window.cargarDiaNutricion(btn.getAttribute('data-day')); }));

  iniciarControlesAdmin();

  inicializarContenidoGeneral();
}

/* ============================================================
   CONTENIDO GENERAL (igual para todos los usuarios)
   - Ideas de comidas (tarjetas con foto, ingredientes y preparación)
   - Biblioteca de videos por grupo muscular
   Solo el administrador puede crear, editar o eliminar.
   Firestore: colección "contenido" (docs "ideas" y "videos") y "contenido_fotos".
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
    const [ideas, videos] = await Promise.all([
      db.collection('contenido').doc('ideas').get(),
      db.collection('contenido').doc('videos').get()
    ]);
    contenidoIdeas = ideas.exists && Array.isArray(ideas.data().items) ? ideas.data().items : [];
    const porGrupo = videos.exists ? videos.data().porGrupo : null;
    contenidoVideos = porGrupo && typeof porGrupo === 'object' ? porGrupo : {};
  } catch (error) {
    console.warn('No se pudo cargar el contenido general', error);
    contenidoIdeas = []; contenidoVideos = {};
    if (currentProfile?.role === 'admin') informar(error, 'No se pudieron cargar las ideas y los videos.');
  }
  window.renderIdeas?.();
  if (musculoActual) window.renderVideosMusculo?.(musculoActual);
}
const guardarIdeas = () => db.collection('contenido').doc('ideas').set({ items: contenidoIdeas, updated_at: firebase.firestore.FieldValue.serverTimestamp() });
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
  const vistaDia = sec?.querySelector('.view-single'), vistaIdea = sec?.querySelector('.view-idea');
  const modalIdea = $('editIdeaModal'), modalVideo = $('editVideoModal');
  [['closeEditIdeaModal', modalIdea], ['closeEditVideoModal', modalVideo]].forEach(([id, modal]) => {
    $(id)?.addEventListener('click', () => modal.classList.remove('active-modal'));
    modal?.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active-modal'); });
  });

  /* ---------- IDEAS DE COMIDAS ---------- */
  window.renderIdeas = () => {
    const grid = $('ideasGrid'); if (!grid) return;
    grid.innerHTML = '';
    contenidoIdeas.forEach((idea, i) => {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'lib-tile idea-tile';
      btn.innerHTML = `<span class="idea-foto"></span><span class="lib-num">${numero(i + 1)}</span><span class="lib-name">${escaparHTML(idea.titulo)}</span><span class="lib-go">${ICONO_PLAY}</span>`;
      btn.addEventListener('click', () => abrirIdea(idea.id));
      grid.appendChild(btn);
      if (idea.imgKey) obtenerFotoGeneral(idea.imgKey).then(src => {
        if (!src) return;
        const f = btn.querySelector('.idea-foto');
        f.style.backgroundImage = `linear-gradient(0deg, rgba(10,10,10,.88) 0%, rgba(10,10,10,.35) 55%, rgba(10,10,10,.15) 100%), url("${src}")`;
        btn.classList.add('con-foto');
      });
    });
    // Casilla para agregar: solo la ve el administrador
    const add = document.createElement('button');
    add.type = 'button'; add.className = 'lib-tile add admin-only';
    add.innerHTML = '<span class="lib-plus">+</span><span class="lib-name">Agregar idea</span>';
    add.addEventListener('click', () => abrirFormularioIdea(null));
    grid.appendChild(add);
    grid.parentNode.querySelectorAll('.ideas-vacio').forEach(el => el.remove());
    if (!contenidoIdeas.length) {
      const vacio = document.createElement('p');
      vacio.className = 'ideas-vacio'; vacio.textContent = 'Pronto vas a encontrar acá nuevas ideas de comidas.';
      grid.parentNode.insertBefore(vacio, grid);
    }
  };

  async function abrirIdea(id) {
    const idea = contenidoIdeas.find(x => x.id === id); if (!idea) return;
    ideaActualId = id;
    $('ideaTitulo').textContent = idea.titulo;
    $('ideaPreparacion').textContent = idea.preparacion || '';
    const ing = idea.ingredientes || [];
    $('ideaCount').textContent = ing.length;
    const ul = $('ideaIngredientes'); ul.innerHTML = '';
    ing.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    const img = $('ideaImg'); img.alt = idea.titulo; img.removeAttribute('src'); img.style.display = 'none';
    vistaDia?.classList.add('hidden'); vistaIdea?.classList.remove('hidden'); window.scrollTo(0, 0);
    const src = idea.imgKey ? await obtenerFotoGeneral(idea.imgKey) : '';
    if (src && ideaActualId === id) { img.src = src; img.style.display = 'block'; }
  }
  $('btnVolverIdea')?.addEventListener('click', () => { vistaIdea?.classList.add('hidden'); vistaDia?.classList.remove('hidden'); ideaActualId = null; });

  function abrirFormularioIdea(id) {
    try {
      exigirAdmin();
      editingIdeaId = id;
      const idea = id ? contenidoIdeas.find(x => x.id === id) : null;
      $('editIdeaHeading').textContent = idea ? 'Editar idea' : 'Agregar idea';
      $('editIdeaTitulo').value = idea?.titulo || '';
      $('editIdeaIngredientes').value = (idea?.ingredientes || []).join('\n');
      $('editIdeaPrep').value = idea?.preparacion || '';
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
      ideaActualId = null; vistaIdea?.classList.add('hidden'); vistaDia?.classList.remove('hidden');
      window.renderIdeas();
    } catch (err) { informar(err); }
  });
  $('editIdeaForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const boton = e.submitter; if (boton) boton.disabled = true;
    try {
      exigirAdmin();
      const datos = {
        titulo: $('editIdeaTitulo').value.trim(),
        ingredientes: $('editIdeaIngredientes').value.split('\n').map(x => x.trim()).filter(Boolean),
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
      window.renderIdeas();
      if (ideaActualId === id) abrirIdea(id);
    } catch (err) { informar(err); }
    finally { if (boton) boton.disabled = false; }
  });

  /* ---------- BIBLIOTECA DE VIDEOS ---------- */
  window.renderVideosMusculo = musculo => {
    musculoActual = musculo;
    const wrap = $('muscleVideosList'); if (!wrap) return;
    wrap.innerHTML = '';
    const lista = contenidoVideos[musculo] || [];
    if (!lista.length) wrap.innerHTML = '<p class="videos-vacio">Todavía no hay videos en este grupo muscular.</p>';
    lista.forEach(v => {
      const yt = (v.url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
      const card = document.createElement('article'); card.className = 'media-card';
      card.innerHTML = `<div class="media-top"><b>${escaparHTML(v.nombre)}</b></div><div class="media-container"><div class="media-placeholder${yt ? ' con-thumb' : ''}" role="button" tabindex="0" aria-label="Reproducir ${escaparHTML(v.nombre)}"><span class="play">${ICONO_PLAY}</span><span>Reproducir video</span></div></div><div class="admin-edit-tools"><button type="button" class="admin-pencil-btn" data-edit>Editar</button><button type="button" class="admin-trash-btn" data-delete>Eliminar</button></div>`;
      const cont = card.querySelector('.media-container'), ph = card.querySelector('.media-placeholder');
      if (yt) cont.style.background = `#000 url("https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg") center / cover no-repeat`;
      const reproducir = () => { cont.style.background = '#000'; cont.innerHTML = videoEmbedHTML(v.url, true) || '<div class="video-vacio">No se pudo cargar el video.</div>'; };
      ph.addEventListener('click', reproducir);
      ph.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reproducir(); } });
      card.querySelector('[data-edit]')?.addEventListener('click', () => abrirFormularioVideo(v.id));
      card.querySelector('[data-delete]')?.addEventListener('click', () => eliminarVideo(v.id));
      wrap.appendChild(card);
    });
  };

  function abrirFormularioVideo(id) {
    try {
      exigirAdmin();
      editingVideoId = id;
      const v = id ? (contenidoVideos[musculoActual] || []).find(x => x.id === id) : null;
      $('editVideoHeading').textContent = v ? 'Editar video' : 'Agregar video';
      $('editVideoGrupo').textContent = musculoActual;
      $('editVideoNombre').value = v?.nombre || '';
      $('editVideoLink').value = v?.url || '';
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
      const nombre = $('editVideoNombre').value.trim(), url = $('editVideoLink').value.trim();
      if (!/^https:\/\//i.test(url)) throw new Error('El enlace del video debe empezar con https://');
      const lista = contenidoVideos[musculoActual] = contenidoVideos[musculoActual] || [];
      if (editingVideoId) Object.assign(lista.find(x => x.id === editingVideoId), { nombre, url });
      else lista.push({ id: nuevoId(), nombre, url });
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
}

/* ---------- ARRANQUE ---------- */
async function iniciarAplicacion() {
  inicializarInterfaz();
  const authScreen = document.getElementById('auth-screen');
  if (!firebaseReady) { authScreen.style.display = 'flex'; return; }
  authScreen.style.display = 'none'; // evita el parpadeo del login si ya hay sesión
  // La sesión dura solo mientras la pestaña/ventana esté abierta: al cerrarla, se cierra la sesión.
  try { await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION); }
  catch (e) { console.warn('No se pudo fijar la persistencia de sesión', e); }
  auth.onAuthStateChanged(async user => {
    if (user) {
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
