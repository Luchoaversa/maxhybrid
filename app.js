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
    ejercicios: [
      { nombre: "1. Caminata Inclinada en Cinta", series: "30 min", videoUrl: "", ejecucion: "Inclinación 8-10, ritmo constante sin sostenerse." }
    ]
  },
  jue: {
    dia: "[ JUE ]",
    enfoque: "Enfoque: Espalda & Bíceps",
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
    ejercicios: [
      { nombre: "Descanso y Recuperación", series: "-", videoUrl: "", ejecucion: "Día libre para favorecer la regeneración muscular." }
    ]
  }
};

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
let currentTraining = null;
let currentNutrition = null;
let currentDayEntrenamiento = 'lun';
let currentDayNutricion = 'lun';
let editingDiaKey = null;
let editingIndex = null;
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
  const editNutri = document.getElementById('btnEditarNutricionDirecto');
  if (editNutri) editNutri.style.display = isAdmin ? '' : 'none';
}

/* ---------- VIDEOS (por enlace) ---------- */
function videoEmbedHTML(url) {
  url = (url || '').trim();
  if (!/^https:\/\//i.test(url)) return '';
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `<div class="video-box"><iframe src="https://www.youtube.com/embed/${yt[1]}" title="Video del ejercicio" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
  const dr = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (dr) return `<div class="video-box"><iframe src="https://drive.google.com/file/d/${dr[1]}/preview" title="Video del ejercicio" allowfullscreen loading="lazy" style="width:100%;height:100%;border:0"></iframe></div>`;
  return `<div class="video-box"><video src="${escaparHTML(url)}" controls preload="metadata"></video></div>`;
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
async function guardarBaseDatosNube() {
  if (!currentTargetUserId) throw new Error('No hay un plan de usuario seleccionado.');
  await db.collection('user_plans').doc(currentTargetUserId).set({
    training: currentTraining,
    nutrition: currentNutrition,
    updated_at: firebase.firestore.FieldValue.serverTimestamp()
  });
}
async function cargarPlanUsuario(userId, email) {
  currentTargetUserId = userId;
  currentTargetEmail = email;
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
  const adminTarget = document.getElementById('adminTargetLabel');
  if (adminTarget) adminTarget.textContent = currentProfile?.role === 'admin' ? `Editando el plan de: ${email}` : '';
  await refrescarPlanes();
}
async function refrescarPlanes() {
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
  await cargarPlanUsuario(authUser.uid, authUser.email);
}
async function cargarListaUsuarios() {
  const wrap = document.getElementById('adminUsersList');
  if (!wrap) return;
  wrap.innerHTML = '<p style="color:#aaa">Cargando usuarios…</p>';
  let snap;
  try { snap = await paso('listar usuarios', db.collection('profiles').orderBy('email').get()); }
  catch (error) { wrap.innerHTML = '<p>No se pudieron cargar los usuarios.</p>'; throw error; }
  const usuarios = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(u => u.role !== 'admin');
  wrap.innerHTML = '';
  usuarios.forEach(u => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'admin-user-btn';
    btn.textContent = `${u.display_name || u.email} — ${u.email}`;
    btn.addEventListener('click', async () => {
      try {
        await guardarBaseDatosNube();
        await cargarPlanUsuario(u.id, u.email);
        wrap.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      } catch (e) { informar(e); }
    });
    wrap.appendChild(btn);
  });
  if (!usuarios.length) wrap.innerHTML = '<p style="color:#aaa">Todavía no hay usuarios registrados.</p>';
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
  menuItems.forEach(item => {
    if (item.id === 'logoutBtn') return;
    item.addEventListener('click', e => {
      e.preventDefault(); const targetId = item.getAttribute('data-target');
      sections.forEach(sec => sec.classList.remove('active'));
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('active');
        const single = target.querySelector('.view-single'), full = target.querySelector('.view-full'), muscle = target.querySelector('.view-muscle-videos');
        if (single) single.classList.remove('hidden'); if (full) full.classList.add('hidden'); if (muscle) muscle.classList.add('hidden');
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
    if (muscle && muscleTitle && muscleView && singleViewTraining) { muscleTitle.textContent = muscle; singleViewTraining.classList.add('hidden'); muscleView.classList.remove('hidden'); }
  }));
  document.getElementById('btnVolverMusculo')?.addEventListener('click', () => { muscleView?.classList.add('hidden'); singleViewTraining?.classList.remove('hidden'); });

  /* --- Edición de ejercicios --- */
  const editModal = document.getElementById('editModal');
  document.getElementById('closeEditModal')?.addEventListener('click', () => editModal.classList.remove('active-modal'));
  editModal?.addEventListener('click', e => { if (e.target === editModal) editModal.classList.remove('active-modal'); });
  window.editarEjercicio = (diaKey, index) => {
    try {
      exigirAdmin(); editingDiaKey = diaKey; editingIndex = index;
      const ej = currentTraining[diaKey].ejercicios[index];
      document.getElementById('editNombre').value = ej.nombre;
      document.getElementById('editSeries').value = ej.series;
      document.getElementById('editTecnica').value = ej.ejecucion;
      document.getElementById('editVideoUrl').value = ej.videoUrl || '';
      editModal.classList.add('active-modal');
    } catch (e) { informar(e); }
  };
  document.getElementById('editExerciseForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      exigirAdmin();
      const ej = currentTraining[editingDiaKey].ejercicios[editingIndex];
      const videoUrl = document.getElementById('editVideoUrl').value.trim();
      if (videoUrl && !/^https:\/\//i.test(videoUrl)) throw new Error('El enlace del video debe empezar con https://');
      ej.nombre = document.getElementById('editNombre').value.trim();
      ej.series = document.getElementById('editSeries').value.trim();
      ej.ejecucion = document.getElementById('editTecnica').value.trim();
      ej.videoUrl = videoUrl;
      await guardarBaseDatosNube();
      await window.cargarDiaEntrenamiento(editingDiaKey);
      window.cargarResumenSemanalEntrenamiento();
      editModal.classList.remove('active-modal');
    } catch (err) { informar(err); }
  });
  window.eliminarEjercicio = async (diaKey, index) => {
    try {
      exigirAdmin(); if (!confirm('¿Seguro que deseas eliminar este ejercicio?')) return;
      currentTraining[diaKey].ejercicios.splice(index, 1);
      await guardarBaseDatosNube(); await window.cargarDiaEntrenamiento(diaKey); window.cargarResumenSemanalEntrenamiento();
    } catch (err) { informar(err); }
  };
  document.getElementById('btnAgregarEjercicio')?.addEventListener('click', async () => {
    try {
      exigirAdmin();
      const nombre = prompt('Nombre del ejercicio:'); if (!nombre?.trim()) return;
      const series = prompt('Series/repeticiones (ej. 3x12):', '3x12') || '3x12';
      const ejecucion = prompt('Técnica / ejecución:') || '';
      currentTraining[currentDayEntrenamiento].ejercicios.push({ nombre: nombre.trim(), series: series.trim(), ejecucion: ejecucion.trim(), videoUrl: '' });
      await guardarBaseDatosNube(); await window.cargarDiaEntrenamiento(currentDayEntrenamiento); window.cargarResumenSemanalEntrenamiento();
    } catch (err) { informar(err); }
  });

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
  window.cargarDiaEntrenamiento = async diaKey => {
    currentDayEntrenamiento = diaKey; const data = currentTraining?.[diaKey]; if (!data || !elEntrenLista) return;
    if (elEntrenDia) elEntrenDia.textContent = NOMBRES_DIA[diaKey] || limpiarDia(data.dia);
    if (elEntrenEnfoque) elEntrenEnfoque.textContent = limpiarEnfoque(data.enfoque);
    const elCount = document.getElementById('entrenamientoCount');
    if (elCount) { const n = data.ejercicios.length; elCount.textContent = `${n} ${n === 1 ? 'ejercicio' : 'ejercicios'}`; }
    elEntrenLista.innerHTML = '';
    data.ejercicios.forEach((ej, idx) => {
      const div = document.createElement('div'); div.className = 'ejercicio-item';
      const videoHTML = videoEmbedHTML(ej.videoUrl) || '<div class="video-vacio">Sin video cargado.</div>';
      const series = formatearSeries(ej.series);
      const chip = series && series !== '-' ? `<span class="ejercicio-series">${escaparHTML(series)}</span>` : '';
      div.innerHTML = `<div class="ejercicio-header" role="button" tabindex="0" aria-expanded="false"><span class="ejercicio-num">${numero(idx + 1)}</span><span class="ejercicio-nombre">${escaparHTML(limpiarNombre(ej.nombre))}</span>${chip}${ICONO_CHEVRON}</div><div class="ejercicio-body"><div class="ejercicio-body-inner">${videoHTML}<p class="ejercicio-ejecucion"><span class="ejercicio-tag">Técnica</span>${escaparHTML(ej.ejecucion)}</p><div class="admin-edit-tools"><button type="button" class="admin-pencil-btn" data-edit="${idx}">Editar ejercicio / video</button><button type="button" class="admin-trash-btn" data-delete="${idx}">Eliminar</button></div></div></div>`;
      const header = div.querySelector('.ejercicio-header');
      const alternar = () => {
        const active = div.classList.contains('active');
        elEntrenLista.querySelectorAll('.ejercicio-item.active').forEach(item => { item.classList.remove('active'); item.querySelector('.ejercicio-header')?.setAttribute('aria-expanded', 'false'); });
        if (!active) { div.classList.add('active'); header.setAttribute('aria-expanded', 'true'); }
      };
      header.addEventListener('click', alternar);
      header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
      div.querySelector('[data-edit]')?.addEventListener('click', () => window.editarEjercicio(diaKey, idx));
      div.querySelector('[data-delete]')?.addEventListener('click', () => window.eliminarEjercicio(diaKey, idx));
      elEntrenLista.appendChild(div);
    });
  };
  window.cargarResumenSemanalEntrenamiento = () => {
    if (!elEntrenScrollSemanal || !currentTraining) return; elEntrenScrollSemanal.innerHTML = '';
    DIAS.filter(k => currentTraining[k]).forEach(k => {
      const d = currentTraining[k];
      const card = document.createElement('article'); card.className = 'semana-card';
      const items = d.ejercicios.length
        ? d.ejercicios.map((e, i) => { const s = formatearSeries(e.series); return `<li class="resumen-ejercicio-item"><span class="resumen-num">${numero(i + 1)}</span><span class="resumen-nombre">${escaparHTML(limpiarNombre(e.nombre))}</span>${s && s !== '-' ? `<span class="resumen-series">${escaparHTML(s)}</span>` : ''}</li>`; }).join('')
        : '<li class="resumen-vacio">Sin ejercicios</li>';
      card.innerHTML = `<header class="semana-head"><span class="semana-dia">${escaparHTML(NOMBRES_DIA[k] || limpiarDia(d.dia))}</span><span class="semana-enfoque">${escaparHTML(limpiarEnfoque(d.enfoque))}</span></header><ol class="resumen-lista">${items}</ol>`;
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

  document.getElementById('adminRefreshUsers')?.addEventListener('click', () => cargarListaUsuarios().catch(informar));
  document.getElementById('adminSavePlan')?.addEventListener('click', async () => { try { exigirAdmin(); await guardarBaseDatosNube(); alert(`Plan guardado para ${currentTargetEmail}.`); } catch (err) { informar(err); } });
}

/* ---------- ARRANQUE ---------- */
function iniciarAplicacion() {
  inicializarInterfaz();
  const authScreen = document.getElementById('auth-screen');
  if (!firebaseReady) { authScreen.style.display = 'flex'; return; }
  authScreen.style.display = 'none'; // evita el parpadeo del login si ya hay sesión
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
