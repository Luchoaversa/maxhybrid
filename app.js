/* RESET Y BASES */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background-color: #0d0d0d;
  color: #ffffff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* BARRA SUPERIOR */
.top-bar {
  background-color: #141414;
  border-bottom: 1px solid #222;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.hamburger-btn {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 1.8rem;
  cursor: pointer;
  line-height: 1;
}

.brand {
  font-size: 1.3rem;
  font-weight: bold;
  letter-spacing: 1px;
}

/* MENÚ LATERAL */
.sidebar {
  position: fixed;
  top: 0;
  left: -260px;
  width: 250px;
  height: 100%;
  background-color: #141414;
  border-right: 1px solid #2a2a2a;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  transition: left 0.3s ease;
  z-index: 200;
}

.sidebar.open {
  left: 0;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  border-bottom: 1px solid #222;
  padding-bottom: 10px;
}

.close-btn {
  background: none;
  border: none;
  color: #888;
  font-size: 1.5rem;
  cursor: pointer;
}

.menu-item {
  color: #ccc;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 12px;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
}

.menu-item:hover {
  background-color: #222;
  color: #fff;
}

/* OVERLAY DETRÁS DEL MENÚ Y MODALES */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: none;
  justify-content: center;
  align-items: center;
  z-index: 150;
}

.overlay.active,
#editModal.active-modal,
#editBloqueModal.active-modal,
#editDiaModal.active-modal,
#editNutriModal.active-modal {
  display: flex !important;
}

/* CONTENEDOR Y PESTAÑAS DINÁMICAS */
.main-content {
  flex: 1;
  padding: 25px;
}

.app-section {
  display: none;
}

.app-section.active {
  display: block;
}

.hidden {
  display: none !important;
}

/* TARJETAS BASE */
.card {
  background-color: #121212;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #222;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  max-width: 500px;
  margin: 0 auto;
}

.card.mb {
  margin-bottom: 15px;
}


.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  border-bottom: 1px solid #222;
  padding-bottom: 10px;
}

.btn-ver {
  background: transparent;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
  text-transform: uppercase;
  font-weight: bold;
  font-size: 0.8rem;
  align-self: flex-start;
  margin-top: 15px;
}

/* HERRAMIENTAS DE EDICIÓN DIRECTA EXCLUSIVAS PARA LUCHO ADMIN */
.admin-edit-tools {
  display: none !important;
}

body.is-admin .admin-edit-tools {
  display: flex !important;
  gap: 8px;
  align-items: center;
  margin-top: 10px;
  flex-wrap: wrap;
}

.admin-pencil-btn {
  background: #1a1a1a;
  border: 1px solid #ff3b30;
  color: #ff3b30;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: bold;
  transition: background 0.2s, color 0.2s;
}

.admin-pencil-btn:hover {
  background: #ff3b30;
  color: #ffffff;
}

.admin-pencil-btn.green {
  border-color: #34c759;
  color: #34c759;
}

.admin-pencil-btn.green:hover {
  background: #34c759;
  color: #000000;
}

.admin-trash-btn {
  background: #1a1a1a;
  border: 1px solid #666;
  color: #aaa;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: bold;
}

.admin-trash-btn:hover {
  background: #333;
  color: #fff;
}

/* PANEL ADMINISTRATIVO: mantiene la identidad visual original */
.admin-panel { width: 100%; max-width: 760px; margin: 0 auto 20px; }
.admin-panel[hidden] { display: none !important; }
.admin-help, .admin-target-label { color: #aaa; font-size: .85rem; line-height: 1.5; margin: 8px 0 12px; }
.admin-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.admin-actions button { background: #1a1a1a; border: 1px solid #ff3b30; color: #ff3b30; border-radius: 6px; padding: 9px 12px; font-weight: 700; font-size: .75rem; cursor: pointer; }
.admin-actions button:last-child { border-color: #34c759; color: #34c759; }
.admin-users-list { display: grid; gap: 7px; margin-top: 10px; }
.admin-user-btn { width: 100%; text-align: left; background: #181818; border: 1px solid #333; border-radius: 7px; color: #ddd; padding: 10px 12px; cursor: pointer; overflow-wrap: anywhere; }
.admin-user-btn:hover, .admin-user-btn.selected { border-color: #ff3b30; color: #fff; background: #241515; }
body.is-admin #btnAgregarBloque { display: inline-block !important; margin: 8px 0; }

/* Ocultar la entrada administrativa a cuentas que no tengan permisos. */
.menu-item[hidden] { display: none !important; }


/* ==========================================================
   INICIO — pensado primero para celular (negro / gris / blanco)
   Ajustes de la imagen: variables al comienzo de .inicio
   ========================================================== */
.inicio {
  --ini-surface: #141414;
  --ini-line: #2a2a2a;
  --ini-text: #f2f2f2;
  --ini-muted: #9a9a9a;
  --hero-img: url('hero.jpg');
  --hero-pos: 50% 15%;      /* qué parte de la foto se ve: X Y (subí o bajá el 2.º número) */
  --hero-img-width: 88%;    /* ancho de la zona de imagen en el celular */
  max-width: 980px;
  margin: 0 auto 24px;
}

/* En el celular el inicio aprovecha todo el ancho */
@media (max-width: 719px) {
  .main-content:has(.inicio) { padding: 14px; }
}

.inicio-hero {
  position: relative;
  min-height: 560px;
  min-height: min(82svh, 640px);
  display: flex;
  align-items: flex-end;
  border: 1px solid var(--ini-line);
  border-radius: 16px;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 85% 10%, #2a2a2a 0%, transparent 60%),
    var(--ini-surface);
}

/* Foto vertical: arriba a la derecha, se funde hacia abajo y hacia la izquierda */
.inicio-hero-img {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: var(--hero-img-width);
  background-image: var(--hero-img);
  background-size: cover;
  background-position: var(--hero-pos);
  background-repeat: no-repeat;
  filter: grayscale(1) contrast(1.05) brightness(.95);  /* borrá esta línea para ver la foto a color */
}

.inicio-hero::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(0deg, var(--ini-surface) 0%, rgba(20,20,20,.92) 36%, rgba(20,20,20,.35) 62%, transparent 82%),
    linear-gradient(90deg, var(--ini-surface) 0%, rgba(20,20,20,.5) 28%, transparent 62%);
}

.inicio-hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 24px 20px 22px;
}

.inicio-saludo {
  color: var(--ini-muted);
  font-size: .95rem;
  margin-bottom: 10px;
}

.inicio-saludo #userDisplayName {
  display: inline-block;
  color: var(--ini-text);
  font-weight: 600;
  text-transform: lowercase;
}

.inicio-saludo #userDisplayName::first-letter {
  text-transform: uppercase;
}

.inicio-title {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(3.2rem, 15vw, 4.8rem);
  line-height: .92;
  letter-spacing: -.5px;
  text-transform: uppercase;
  color: var(--ini-text);
  margin-bottom: 14px;
}

.inicio-lead {
  color: #c4c4c4;
  font-size: 1rem;
  line-height: 1.5;
  max-width: 32ch;
  margin-bottom: 20px;
}

/* Botones grandes y apilados: cómodos para el pulgar */
.inicio-cta {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.inicio-btn {
  width: 100%;
  min-height: 48px;
  font-size: .95rem;
  font-weight: 700;
  padding: 13px 20px;
  border-radius: 999px;
  cursor: pointer;
  text-align: center;
  transition: background .2s, color .2s, border-color .2s;
}

.inicio-btn.primary {
  background: var(--ini-text);
  color: #0d0d0d;
  border: 1px solid var(--ini-text);
}

.inicio-btn.primary:hover { background: #d9d9d9; border-color: #d9d9d9; }

.inicio-btn.ghost {
  background: rgba(20,20,20,.55);
  color: var(--ini-text);
  border: 1px solid #6a6a6a;
}

.inicio-btn.ghost:hover { border-color: var(--ini-text); background: rgba(255,255,255,.08); }

/* Accesos a las secciones */
.inicio-tiles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 12px;
}

.inicio-tile {
  display: grid;
  grid-template-columns: 44px 1fr;
  column-gap: 14px;
  row-gap: 2px;
  align-items: center;
  min-height: 72px;
  text-align: left;
  background: var(--ini-surface);
  color: var(--ini-text);
  border: 1px solid var(--ini-line);
  border-radius: 14px;
  padding: 14px 16px;
  cursor: pointer;
  transition: border-color .2s, background .2s;
}

.inicio-tile:hover,
.inicio-tile:active { border-color: #6a6a6a; background: #181818; }

.inicio-tile svg {
  grid-row: 1 / span 2;
  width: 44px;
  height: 44px;
  padding: 10px;
  border-radius: 12px;
  background: #1f1f1f;
  border: 1px solid var(--ini-line);
  fill: none;
  stroke: var(--ini-text);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.inicio-tile-title { font-weight: 700; font-size: 1rem; align-self: end; }
.inicio-tile-text { color: var(--ini-muted); font-size: .85rem; line-height: 1.4; align-self: start; }

.inicio-btn:focus-visible,
.inicio-tile:focus-visible {
  outline: 2px solid var(--ini-text);
  outline-offset: 3px;
}

/* Celulares grandes / tablet vertical: botones en fila */
@media (min-width: 480px) {
  .inicio-cta { flex-direction: row; flex-wrap: wrap; }
  .inicio-btn { width: auto; }
}

/* Escritorio: la foto ocupa solo la derecha y el texto va a la izquierda */
@media (min-width: 720px) {
  .inicio { --hero-img-width: 58%; }
  .inicio-hero { min-height: 480px; align-items: center; }
  .inicio-hero-content { padding: 48px; max-width: 520px; }
  .inicio-hero-img { opacity: .85; }
  .inicio-title { font-size: clamp(3.2rem, 7vw, 5.6rem); }
  .inicio-hero::after {
    background:
      linear-gradient(0deg, var(--ini-surface) 0%, transparent 28%),
      linear-gradient(90deg, var(--ini-surface) 0%, var(--ini-surface) 36%, rgba(20,20,20,0) 78%);
  }
  .inicio-tiles { grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .inicio-tile { grid-template-columns: 1fr; row-gap: 8px; padding: 22px; }
  .inicio-tile svg { grid-row: auto; margin-bottom: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .inicio-btn, .inicio-tile { transition: none; }
}


/* ==========================================================
   INICIO — panel inferior: hábitos de hoy + tip del día
   (reemplaza a las tarjetas de acceso; las reglas .inicio-tile viejas ya no se usan)
   ========================================================== */
.inicio-panel {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-top: 12px;
}

.habitos,
.tip {
  background: var(--ini-surface);
  border: 1px solid var(--ini-line);
  border-radius: 16px;
  padding: 18px;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
}

.panel-title {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.6rem;
  line-height: 1;
  letter-spacing: .5px;
  text-transform: uppercase;
  color: var(--ini-text);
}

.habitos-count {
  color: var(--ini-muted);
  font-weight: 700;
  font-size: .95rem;
  font-variant-numeric: tabular-nums;
}

.habitos-bar {
  height: 4px;
  background: #262626;
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 14px;
}

.habitos-bar span {
  display: block;
  height: 100%;
  width: 0;
  background: var(--ini-text);
  border-radius: 99px;
  transition: width .35s ease;
}

.habitos-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.habito {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 112px;
  padding: 14px;
  text-align: left;
  background: #181818;
  color: var(--ini-text);
  border: 1px solid var(--ini-line);
  border-radius: 14px;
  cursor: pointer;
  transition: border-color .2s, background .2s;
}

.habito svg {
  width: 26px;
  height: 26px;
  margin-bottom: 8px;
  fill: none;
  stroke: var(--ini-text);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.habito b { font-size: .98rem; }
.habito small { color: var(--ini-muted); font-size: .78rem; line-height: 1.3; }

/* Círculo de "hecho" arriba a la derecha */
.habito::after {
  content: "";
  position: absolute;
  top: 12px;
  right: 12px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid #4a4a4a;
  background: transparent center / 13px no-repeat;
  transition: background-color .2s, border-color .2s;
}

.habito[aria-pressed="true"] { border-color: #8a8a8a; background: #1e1e1e; }

.habito[aria-pressed="true"]::after {
  background-color: var(--ini-text);
  border-color: var(--ini-text);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230d0d0d' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E");
}

.habito:active { background: #202020; }

.habito:focus-visible {
  outline: 2px solid var(--ini-text);
  outline-offset: 3px;
}

/* Tip del día: nombre del día enorme y apenas visible de fondo */
.tip {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 10px;
  min-height: 190px;
  background:
    radial-gradient(100% 90% at 100% 0%, #222 0%, transparent 60%),
    var(--ini-surface);
}

.tip-day {
  position: absolute;
  top: -6px;
  right: 10px;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(3.6rem, 18vw, 6rem);
  line-height: 1;
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 1px #343434;
  pointer-events: none;
  user-select: none;
}

.tip-label {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ini-muted);
  font-size: .85rem;
  font-weight: 600;
}

.tip-label::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ini-text);
}

.tip-text {
  position: relative;
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ini-text);
  max-width: 28ch;
}

@media (min-width: 720px) {
  .inicio-panel { grid-template-columns: 1.6fr 1fr; gap: 12px; }
  .habitos-grid { grid-template-columns: repeat(2, 1fr); }
  .tip { min-height: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .habito, .habitos-bar span { transition: none; }
}


/* ==========================================================
   INICIO — tarjetas con foto: nítida a la derecha y difuminada hacia la izquierda
   Archivos: media/fuerza.jpg y media/nutricio.jpg
   Ajustes por tarjeta: --foto-pos (qué parte de la foto se ve) y --foto-ancho
   ========================================================== */
.inicio-banda {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin-top: 12px;
}

.foto {
  --foto-ancho: 68%;
  --foto-pos: 50% 25%;
  position: relative;
  margin: 0;
  min-height: 230px;
  display: flex;
  align-items: center;
  border: 1px solid var(--ini-line);
  border-radius: 16px;
  overflow: hidden;
  background:
    radial-gradient(120% 90% at 90% 0%, #262626 0%, transparent 60%),
    var(--ini-surface);
}

/* La foto: clara a la derecha, se difumina hacia la izquierda */
.foto::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: var(--foto-ancho);
  background: var(--foto) var(--foto-pos) / cover no-repeat;
  filter: grayscale(1) contrast(1.05);   /* borrá esta línea para ver la foto a color */
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 30%, #000 65%);
          mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 30%, #000 65%);
  transition: transform .6s ease;
}

.foto figcaption {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 54%;
  padding: 22px 0 22px 20px;
}

.foto-num {
  color: var(--ini-muted);
  font-size: .8rem;
  font-weight: 700;
  letter-spacing: 1px;
  font-variant-numeric: tabular-nums;
}

.foto figcaption strong {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(2.2rem, 10vw, 3rem);
  line-height: .95;
  text-transform: uppercase;
  color: var(--ini-text);
}

.foto figcaption small {
  color: #bdbdbd;
  font-size: .85rem;
  line-height: 1.4;
}

.foto-fuerza    { --foto: url('media/fuerza.jpg'); }
.foto-nutricion { --foto: url('media/nutricion.jpg'); }

/* Escritorio: las dos tarjetas una al lado de la otra */
@media (min-width: 720px) {
  .inicio-banda { grid-template-columns: 1fr 1fr; }
  .foto { min-height: 300px; }
  .foto figcaption { padding-left: 28px; }
  .foto:hover::before { transform: scale(1.04); }
}

@media (prefers-reduced-motion: reduce) {
  .foto::before { transition: none; }
}


/* ==========================================================
   ACCESO (login / registro) — moderno, oscuro y en blanco y negro
   La foto es la misma del inicio (hero.jpg). Para usar otra, cambiá --auth-img.
   ========================================================== */
#auth-screen {
  --auth-img: url('media/inicio.jpg');
  --auth-pos: 50% 15%;
  --a-surface: #141414;
  --a-line: #2a2a2a;
  --a-text: #f2f2f2;
  --a-muted: #9a9a9a;
  display: none;                 /* la app lo muestra solo cuando no hay sesión */
  flex-direction: column;
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow-y: auto;
  background: #0d0d0d;
  color: var(--a-text);
}

.auth-photo {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 62%;
  min-height: 380px;
  background:
    radial-gradient(120% 80% at 85% 0%, #2a2a2a 0%, transparent 60%);
}

.auth-photo::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--auth-img) var(--auth-pos) / cover no-repeat;
  filter: grayscale(1) contrast(1.05) brightness(.9);   /* borrá esta línea para ver la foto a color */
  -webkit-mask-image: linear-gradient(180deg, #000 25%, transparent 92%);
          mask-image: linear-gradient(180deg, #000 25%, transparent 92%);
}

.auth-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(13,13,13,.75) 0%, rgba(13,13,13,.25) 55%, transparent 100%);
}

.auth-panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100%;
  padding: 22px 20px calc(24px + env(safe-area-inset-bottom, 0px));
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: auto;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.35rem;
  letter-spacing: 2px;
}

.auth-brand svg {
  width: 26px;
  height: 26px;
  fill: none;
  stroke: var(--a-text);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.auth-head { margin: 40px 0 22px; }

.auth-title {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(3.2rem, 15vw, 4.6rem);
  line-height: .92;
  letter-spacing: -.5px;
  text-transform: uppercase;
  color: var(--a-text);
  margin-bottom: 12px;
}

.auth-sub {
  color: #c4c4c4;
  font-size: 1rem;
  line-height: 1.5;
  max-width: 32ch;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 420px;
}

.auth-field { position: relative; }

.auth-field > svg {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #8a8a8a;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}

.auth-field input {
  -webkit-appearance: none;
          appearance: none;
  width: 100%;
  height: 54px;
  padding: 0 52px 0 48px;
  background: rgba(20,20,20,.88);
  color: #fff;
  font-size: 1rem;              /* 16px: evita el zoom automático en iPhone */
  border: 1px solid var(--a-line);
  border-radius: 14px;
  outline: none;
  transition: border-color .2s, background .2s;
}

.auth-field input::placeholder { color: #777; }

.auth-field input:focus {
  border-color: var(--a-text);
  background: #181818;
}

.auth-field input:-webkit-autofill {
  -webkit-text-fill-color: #fff;
  -webkit-box-shadow: 0 0 0 1000px #181818 inset;
  caret-color: #fff;
}

.auth-field button {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  background: none;
  border: 0;
  font-size: 1.05rem;
  cursor: pointer;
  filter: grayscale(1) opacity(.75);
}

.auth-submit {
  height: 54px;
  margin-top: 6px;
  background: var(--a-text);
  color: #0d0d0d;
  font-size: 1rem;
  font-weight: 700;
  border: 1px solid var(--a-text);
  border-radius: 999px;
  cursor: pointer;
  transition: background .2s, border-color .2s, opacity .2s;
}

.auth-submit:hover { background: #d9d9d9; border-color: #d9d9d9; }
.auth-submit:disabled { opacity: .6; cursor: default; }

.auth-toggle {
  background: none;
  border: 0;
  padding: 12px;
  color: var(--a-muted);
  font-size: .92rem;
  cursor: pointer;
  transition: color .2s;
}

.auth-toggle:hover { color: var(--a-text); }

.auth-submit:focus-visible,
.auth-toggle:focus-visible,
.auth-field button:focus-visible {
  outline: 2px solid var(--a-text);
  outline-offset: 3px;
}

/* Escritorio: formulario a la izquierda y foto grande a la derecha */
@media (min-width: 900px) {
  #auth-screen { flex-direction: row; align-items: stretch; }

  .auth-photo {
    width: 62%;
    height: 100%;
    min-height: 0;
  }

  .auth-photo::before {
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 45%);
            mask-image: linear-gradient(90deg, transparent 0%, #000 45%);
  }

  .auth-photo::after { background: none; }

  .auth-panel {
    width: min(540px, 100%);
    margin-left: 5vw;
    padding: 40px 0;
    justify-content: center;
  }

  .auth-brand { margin-bottom: 0; }
  .auth-head { margin: 48px 0 26px; }
  .auth-title { font-size: clamp(3.6rem, 6vw, 5.4rem); }
}

@media (prefers-reduced-motion: reduce) {
  .auth-field input, .auth-submit, .auth-toggle { transition: none; }
}


/* ==========================================================
   ENTRENAMIENTO y NUTRICIÓN — estilo app, mobile first
   Negro / blanco, con toques ROJOS (entrenamiento) y VERDES (nutrición).
   Todo el color de acento sale de --acc: cambialo y cambia toda la sección.
   Foto del plato en blanco y negro: en #sec-nutricion poné --foto-filtro: grayscale(1) contrast(1.05);
   ========================================================== */
#sec-entrenamiento,
#sec-nutricion {
  --s-surface: #141414;
  --s-raise: #1a1a1a;
  --s-line: #2a2a2a;
  --s-text: #f2f2f2;
  --s-muted: #9a9a9a;
  --acc: #ff3b30;
  --acc-soft: rgba(255, 59, 48, .14);
  --acc-line: rgba(255, 59, 48, .45);
  --acc-ink: #ffffff;
  max-width: 720px;
  margin: 0 auto 24px;
}

#sec-nutricion {
  --acc: #34c759;
  --acc-soft: rgba(52, 199, 89, .14);
  --acc-line: rgba(52, 199, 89, .45);
  --acc-ink: #06130a;
  --foto-filtro: none;
}

/* En el celular estas secciones aprovechan todo el ancho */
@media (max-width: 719px) {
  .main-content:has(#sec-entrenamiento.active),
  .main-content:has(#sec-nutricion.active) { padding: 14px 14px 28px; }
}

#sec-entrenamiento button,
#sec-nutricion button { font-family: inherit; -webkit-tap-highlight-color: transparent; }

/* ---------- Encabezado de sección ---------- */
.sec-head { padding: 6px 4px 18px; }
.sec-head.compact { padding-bottom: 14px; }

.sec-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--acc);
  font-size: .75rem;
  font-weight: 700;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.sec-eyebrow::before {
  content: "";
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--acc);
}

.sec-title {
  margin: 10px 0 10px;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(3.2rem, 15vw, 4.6rem);
  line-height: .92;
  letter-spacing: -.5px;
  text-transform: uppercase;
  color: var(--s-text);
}

.sec-title.sm { margin: 8px 0 0; font-size: clamp(2.3rem, 11vw, 3.1rem); }
.sec-title .dot { color: var(--acc); }

.sec-lead { max-width: 34ch; color: #bdbdbd; font-size: .98rem; line-height: 1.5; }

/* ---------- Tira de días ---------- */
.days-bar {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
  max-width: none;
  margin: 0 0 16px;
  padding: 0;
}

.day-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 10px 0 8px;
  background: var(--s-surface);
  border: 1px solid var(--s-line);
  border-radius: 16px;
  color: var(--s-muted);
  cursor: pointer;
  transition: background .2s, border-color .2s, color .2s, transform .15s;
}

.day-btn .dn { font-size: .66rem; font-weight: 700; letter-spacing: .08em; }

.day-btn .dd {
  min-height: 1.35rem;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.4rem;
  line-height: 1;
  color: var(--s-text);
  font-variant-numeric: tabular-nums;
  transition: color .2s;
}

/* Punto de "hoy" */
.day-btn::after {
  content: "";
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: transparent;
}

.day-btn.hoy::after { background: var(--acc); }
.day-btn:active { transform: scale(.96); }

.day-btn.active {
  background: var(--acc);
  border-color: var(--acc);
  color: var(--acc-ink);
}

.day-btn.active .dd { color: var(--acc-ink); }
.day-btn.active.hoy::after { background: var(--acc-ink); }

.day-btn:focus-visible,
.btn-volver:focus-visible,
.btn-ver-completo:focus-visible,
.lib-tile:focus-visible,
.ejercicio-header:focus-visible {
  outline: 2px solid var(--s-text);
  outline-offset: 3px;
}

/* ---------- Tarjeta del día (entrenamiento) ---------- */
.dia-card {
  display: flex;
  flex-direction: column;
  padding: 20px 16px 16px;
  border: 1px solid var(--s-line);
  border-radius: 22px;
  background:
    radial-gradient(120% 70% at 100% 0%, var(--acc-soft) 0%, transparent 60%),
    var(--s-surface);
}

.dia-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; }

.dia-nombre {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(2.6rem, 13vw, 3.6rem);
  line-height: .92;
  text-transform: uppercase;
  color: var(--s-text);
}

.dia-count {
  flex: none;
  margin-bottom: 4px;
  padding: 6px 12px;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  background: var(--acc-soft);
  color: var(--acc);
  font-size: .78rem;
  font-weight: 700;
  white-space: nowrap;
}

.dia-label {
  display: block;
  margin-bottom: 4px;
  color: var(--s-muted);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.dia-enfoque { margin: 16px 0 18px; padding-top: 14px; border-top: 1px solid var(--s-line); }
.dia-enfoque p { color: #dedede; font-size: 1rem; font-weight: 600; line-height: 1.35; }

/* ---------- Lista de ejercicios (acordeón) ---------- */
.ejercicios-lista-container { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; }

.ejercicio-item {
  overflow: hidden;
  background: var(--s-raise);
  border: 1px solid var(--s-line);
  border-radius: 16px;
  transition: border-color .2s, background .2s;
}

.ejercicio-item.active { border-color: var(--acc-line); background: #1c1c1c; }

.ejercicio-header {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 58px;
  padding: 12px 14px;
  cursor: pointer;
  user-select: none;
}

.ejercicio-num {
  flex: none;
  min-width: 1.5em;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.35rem;
  line-height: 1;
  color: #595959;
  font-variant-numeric: tabular-nums;
  transition: color .2s;
}

.ejercicio-item.active .ejercicio-num { color: var(--acc); }

.ejercicio-nombre { flex: 1; min-width: 0; color: var(--s-text); font-size: .95rem; font-weight: 600; line-height: 1.3; }

.ejercicio-series {
  flex: none;
  padding: 4px 10px;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  background: var(--acc-soft);
  color: var(--acc);
  font-size: .78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ejercicio-arrow {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--s-muted);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform .3s ease, stroke .2s;
}

.ejercicio-item.active .ejercicio-arrow { transform: rotate(180deg); stroke: var(--s-text); }

/* Apertura suave sin alturas fijas */
.ejercicio-body {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows .3s ease, visibility 0s linear .3s;
}

.ejercicio-item.active .ejercicio-body {
  grid-template-rows: 1fr;
  visibility: visible;
  transition: grid-template-rows .3s ease, visibility 0s;
}

.ejercicio-body-inner { min-height: 0; overflow: hidden; padding: 0 14px; }

.video-box {
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 2px 0 12px;
  overflow: hidden;
  background: #000;
  border-radius: 12px;
}

.video-box video { width: 100%; height: 100%; object-fit: contain; }

.video-vacio {
  margin: 2px 0 12px;
  padding: 18px;
  border: 1px dashed #3a3a3a;
  border-radius: 12px;
  color: var(--s-muted);
  font-size: .82rem;
  text-align: center;
}

.ejercicio-ejecucion { margin-bottom: 14px; color: #c4c4c4; font-size: .9rem; line-height: 1.5; }

.ejercicio-tag {
  display: block;
  margin-bottom: 4px;
  color: var(--acc);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.ejercicio-body-inner .admin-edit-tools { margin: 0 0 14px; }

/* ---------- Botón "ver completo" ---------- */
.btn-ver-completo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;
  width: 100%;
  min-height: 52px;
  margin-top: 4px;
  padding: 0 20px;
  background: transparent;
  color: var(--s-text);
  border: 1px solid #3a3a3a;
  border-radius: 999px;
  font-size: .95rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  cursor: pointer;
  transition: border-color .2s, background .2s;
}

.btn-ver-completo svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: var(--acc);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform .2s;
}

.btn-ver-completo:hover { border-color: var(--s-text); background: rgba(255, 255, 255, .05); }
.btn-ver-completo:hover svg { transform: translateX(3px); }

/* ---------- Botones de admin dentro de estas secciones ---------- */
#sec-entrenamiento .admin-pencil-btn,
#sec-nutricion .admin-pencil-btn,
#sec-entrenamiento .admin-trash-btn {
  min-height: 40px;
  padding: 9px 16px;
  background: transparent;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  color: var(--acc);
  font-size: .8rem;
  font-weight: 700;
}

#sec-entrenamiento .admin-pencil-btn:hover,
#sec-nutricion .admin-pencil-btn:hover { background: var(--acc); color: var(--acc-ink); }

#sec-entrenamiento .admin-trash-btn { border-color: #3a3a3a; color: #aaa; }
#sec-entrenamiento .admin-trash-btn:hover { background: #2a2a2a; color: #fff; }

#sec-entrenamiento #btnAgregarBloque { width: 100%; margin: 0 0 10px; border-style: dashed; }

/* ---------- Biblioteca / Ideas ---------- */
.lib { margin-top: 30px; }

.lib-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 4px 12px; }

.lib-title {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.7rem;
  line-height: 1;
  letter-spacing: .5px;
  text-transform: uppercase;
  color: var(--s-text);
}

.lib-sub { color: var(--s-muted); font-size: .8rem; text-align: right; }

.lib-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

.lib-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 118px;
  padding: 14px;
  background: var(--s-surface);
  border: 1px solid var(--s-line);
  border-radius: 18px;
  color: var(--s-text);
  text-align: left;
  cursor: pointer;
  transition: border-color .2s, background .2s, transform .15s;
}

.lib-tile:hover { border-color: var(--acc-line); background: #181818; }
.lib-tile:active { transform: scale(.98); }

.lib-num { color: var(--s-muted); font-size: .75rem; font-weight: 700; letter-spacing: .1em; font-variant-numeric: tabular-nums; }

.lib-name {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.6rem;
  line-height: .98;
  text-transform: uppercase;
}

.lib-go {
  position: absolute;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  background: #1f1f1f;
  border: 1px solid var(--s-line);
  border-radius: 50%;
  transition: background .2s, border-color .2s;
}

.lib-go svg { width: 14px; height: 14px; fill: var(--acc); stroke: var(--acc); stroke-width: 2; stroke-linejoin: round; }
.lib-tile:hover .lib-go { background: var(--acc-soft); border-color: var(--acc-line); }

/* Ideas de comidas: casillas para completar */
.lib-tile.add { justify-content: space-between; border-style: dashed; border-color: var(--acc-line); background: transparent; }
.lib-tile.add:hover { background: var(--acc-soft); }
.lib-tile.add .lib-name { font-size: 1.25rem; }

.lib-plus {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--acc-soft);
  border: 1px solid var(--acc-line);
  color: var(--acc);
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1;
}

/* ---------- Volver ---------- */
.btn-volver {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 4px 0 12px;
  padding: 8px 16px 8px 10px;
  background: var(--s-surface);
  border: 1px solid var(--s-line);
  border-radius: 999px;
  color: var(--s-text);
  font-size: .85rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color .2s;
}

.btn-volver:hover { border-color: #5a5a5a; }

.btn-volver svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--acc);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Tarjetas de las vistas secundarias ---------- */
.scroll-container { max-width: none; margin: 0; }

.media-card,
.semana-card {
  margin-bottom: 12px;
  padding: 16px;
  background: var(--s-surface);
  border: 1px solid var(--s-line);
  border-radius: 20px;
}

/* Video de un grupo muscular */
.media-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }

.media-top b {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.5rem;
  line-height: 1;
  text-transform: uppercase;
  color: var(--s-text);
}

.media-top .tag {
  padding: 5px 12px;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  background: var(--acc-soft);
  color: var(--acc);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.media-container {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--s-line);
  border-radius: 14px;
  background: radial-gradient(90% 90% at 80% 0%, #262626 0%, transparent 70%), #0b0b0b;
}

.media-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 100%;
  color: var(--s-muted);
  font-size: .85rem;
  font-weight: 600;
  cursor: pointer;
}

.media-placeholder .play {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 1px solid var(--acc-line);
  border-radius: 50%;
  background: var(--acc-soft);
}

.media-placeholder .play svg { width: 22px; height: 22px; margin-left: 2px; fill: var(--acc); stroke: var(--acc); stroke-width: 2; stroke-linejoin: round; }
.media-desc { margin-top: 12px; color: #bdbdbd; font-size: .9rem; line-height: 1.5; }

/* Semana completa — entrenamiento */
.semana-head { display: flex; flex-direction: column; gap: 3px; margin-bottom: 4px; padding-bottom: 12px; border-bottom: 1px solid var(--s-line); }

.semana-dia {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.9rem;
  line-height: 1;
  text-transform: uppercase;
  color: var(--s-text);
}

.semana-enfoque { color: var(--acc); font-size: .82rem; font-weight: 600; }

.resumen-lista { list-style: none; }

.resumen-ejercicio-item {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #222;
  font-size: .9rem;
}

.resumen-ejercicio-item:last-child { padding-bottom: 0; border-bottom: 0; }

.resumen-num {
  min-width: 1.5em;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.05rem;
  color: #595959;
  font-variant-numeric: tabular-nums;
}

.resumen-nombre { flex: 1; min-width: 0; color: #dcdcdc; }
.resumen-series { color: var(--acc); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.resumen-vacio { padding: 10px 0 0; color: var(--s-muted); font-size: .85rem; }

/* ---------- Nutrición: plato del día ---------- */
.comida-card {
  overflow: hidden;
  background: var(--s-surface);
  border: 1px solid var(--s-line);
  border-radius: 22px;
}

/* Foto a pantalla ancha; si no hay foto se ve el plato dibujado */
.comida-media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23454545' stroke-width='.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='8.5'/%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3C/svg%3E") center 38% / 96px no-repeat,
    radial-gradient(90% 80% at 85% 5%, #2a2a2a 0%, transparent 70%),
    #121212;
}

.comida-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: var(--foto-filtro, none);
}

.comida-img:not([src]) { display: none; }

.comida-media::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(0deg, rgba(10, 10, 10, .94) 0%, rgba(10, 10, 10, .55) 36%, transparent 70%);
}

.comida-dia {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 13px;
  background: rgba(13, 13, 13, .62);
  -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, .16);
  border-radius: 999px;
  color: var(--s-text);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.comida-dia::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--acc); }

.comida-title {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 2;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: clamp(2.2rem, 10vw, 3rem);
  line-height: .93;
  text-transform: uppercase;
  color: #fff;
  text-shadow: 0 2px 14px rgba(0, 0, 0, .5);
}

.comida-body { display: flex; flex-direction: column; gap: 22px; padding: 20px 16px 16px; }

.comida-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: var(--s-muted);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.comida-label .n {
  padding: 1px 8px;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  background: var(--acc-soft);
  color: var(--acc);
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
}

.comida-lista { list-style: none; margin: 0; padding: 0; }

.comida-lista li {
  position: relative;
  padding: 11px 0 11px 22px;
  border-bottom: 1px solid #232323;
  color: #e4e4e4;
  font-size: .95rem;
  line-height: 1.4;
}

.comida-lista li:last-child { border-bottom: 0; }

.comida-lista li::before {
  content: "";
  position: absolute;
  left: 3px;
  top: 19px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--acc);
}

.comida-prep { padding: 14px 16px 16px; background: var(--s-raise); border: 1px solid var(--s-line); border-radius: 16px; }
.comida-prep .comida-label { margin-bottom: 6px; }
.comida-text { color: #c4c4c4; font-size: .95rem; line-height: 1.6; }

/* Semana completa — nutrición */
.semana-row { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }

.semana-thumb {
  flex: none;
  width: 76px;
  height: 76px;
  overflow: hidden;
  border: 1px solid var(--s-line);
  border-radius: 16px;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23454545' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='8.5'/%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3C/svg%3E") center / 44px no-repeat,
    #181818;
}

.thumb-img { display: block; width: 100%; height: 100%; object-fit: cover; filter: var(--foto-filtro, none); }
.semana-titulo { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
#sec-nutricion .semana-dia { color: var(--acc); font-family: inherit; font-size: .72rem; font-weight: 700; letter-spacing: .14em; }

.semana-plato {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.6rem;
  line-height: .98;
  text-transform: uppercase;
  color: var(--s-text);
}

.chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; padding: 0; list-style: none; }

.chips li {
  padding: 5px 11px;
  background: var(--s-raise);
  border: 1px solid var(--s-line);
  border-radius: 999px;
  color: #d4d4d4;
  font-size: .78rem;
  line-height: 1.3;
}

.semana-card .comida-text { font-size: .88rem; line-height: 1.55; color: #b4b4b4; }

/* ---------- Escritorio ---------- */
@media (min-width: 720px) {
  .days-bar { gap: 8px; }
  .day-btn { padding: 12px 0 10px; }
  .lib-grid { grid-template-columns: repeat(3, 1fr); }
  #sec-nutricion .lib-grid { grid-template-columns: repeat(4, 1fr); }

  .comida-card { display: grid; grid-template-columns: 1fr 1.1fr; }
  .comida-media { aspect-ratio: auto; min-height: 380px; }
  .comida-body { padding: 24px 22px 22px; }
}

/* ---------- Formularios de edición: hoja inferior ---------- */
#editModal,
#editBloqueModal,
#editDiaModal,
#editNutriModal {
  z-index: 9999;
  align-items: flex-end;
  -webkit-backdrop-filter: blur(4px);
          backdrop-filter: blur(4px);
}

#editModal, #editBloqueModal, #editDiaModal { --acc: #ff3b30; --acc-ink: #ffffff; }
#editNutriModal { --acc: #34c759; --acc-ink: #06130a; }

.sheet {
  width: 100%;
  max-width: 520px;
  max-height: 92vh;
  max-height: 92svh;
  overflow-y: auto;
  padding: 10px 20px calc(22px + env(safe-area-inset-bottom, 0px));
  background: #141414;
  border: 1px solid #2a2a2a;
  border-bottom: 0;
  border-radius: 26px 26px 0 0;
  animation: sheetUp .28s ease;
}

@keyframes sheetUp { from { transform: translateY(28px); opacity: 0; } to { transform: none; opacity: 1; } }

.sheet-grip { width: 40px; height: 4px; margin: 0 auto 16px; border-radius: 4px; background: #3a3a3a; }

.sheet-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 18px; }

.sheet-eyebrow {
  display: block;
  margin-bottom: 6px;
  color: var(--acc);
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.sheet-head h2 {
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 2rem;
  line-height: .95;
  text-transform: uppercase;
  color: #f2f2f2;
}

.sheet-close {
  flex: none;
  width: 40px;
  height: 40px;
  background: #1f1f1f;
  border: 1px solid #2a2a2a;
  border-radius: 50%;
  color: #bbb;
  font-size: 1rem;
  cursor: pointer;
}

.sheet-close:hover { color: #fff; border-color: #5a5a5a; }

.sheet-form { display: flex; flex-direction: column; gap: 14px; }

.field { display: flex; flex-direction: column; gap: 7px; }

.field > span {
  color: #9a9a9a;
  font-size: .7rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.field input,
.field textarea {
  -webkit-appearance: none;
          appearance: none;
  width: 100%;
  padding: 14px 16px;
  background: #181818;
  border: 1px solid #2a2a2a;
  border-radius: 14px;
  outline: none;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;            /* 16px: evita el zoom automático en iPhone */
  line-height: 1.45;
  transition: border-color .2s, background .2s;
}

.field textarea { resize: vertical; }
.field input::placeholder,
.field textarea::placeholder { color: #666; }
.field input:focus,
.field textarea:focus { border-color: var(--acc); background: #1b1b1b; }
.field input[type="file"] { padding: 12px; border-style: dashed; color: #aaa; font-size: .9rem; }

.sheet-submit {
  height: 54px;
  margin-top: 6px;
  background: var(--acc);
  border: 1px solid var(--acc);
  border-radius: 999px;
  color: var(--acc-ink);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: opacity .2s;
}

.sheet-submit:hover { opacity: .9; }

@media (min-width: 720px) {
  #editModal,
  #editNutriModal { align-items: center; }
  .sheet { padding: 22px 26px 26px; border-bottom: 1px solid #2a2a2a; border-radius: 24px; }
  .sheet-grip { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .day-btn, .ejercicio-item, .ejercicio-arrow, .ejercicio-body, .lib-tile, .btn-ver-completo svg, .sheet { transition: none; animation: none; }
}

/* ============================================================
   ENTRENAMIENTO: grupo muscular bajo el día + bloques
   ============================================================ */

/* Grupo muscular dentro de la tira de días */
.day-btn .dg {
  width: 100%;
  min-height: .7rem;
  padding: 0 2px;
  overflow: hidden;
  color: var(--acc);
  font-size: .5rem;
  font-weight: 700;
  letter-spacing: .02em;
  line-height: 1.2;
  text-align: center;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}
.day-btn.active .dg { color: var(--acc-ink); }
@media (min-width: 720px) { .day-btn .dg { font-size: .62rem; } }

/* Grupo muscular bajo el nombre del día (tarjeta) */
.dia-titulo { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dia-grupo {
  color: var(--acc);
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .16em;
  text-transform: uppercase;
}
.dia-grupo[hidden] { display: none; }
.dia-enfoque .admin-edit-tools { margin-top: 12px; }

/* Bloques */
.ejercicios-lista-container { gap: 10px; }

.bloque {
  overflow: hidden;
  background: var(--s-raise);
  border: 1px solid var(--s-line);
  border-radius: 18px;
  transition: border-color .2s;
}
.bloque.abierto { border-color: var(--acc-line); }

.bloque-header {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 60px;
  padding: 14px 16px;
  background: none;
  border: 0;
  color: var(--s-text);
  text-align: left;
  cursor: pointer;
}
.bloque-header:focus-visible { outline: 2px solid var(--s-text); outline-offset: -2px; border-radius: 18px; }

.bloque-titulo {
  flex: 1;
  min-width: 0;
  font-family: 'Barlow Condensed', 'Arial Narrow', Impact, sans-serif;
  font-weight: 800;
  font-size: 1.3rem;
  line-height: 1.1;
  letter-spacing: .02em;
  text-transform: uppercase;
}

.bloque-n {
  flex: none;
  min-width: 26px;
  padding: 3px 9px;
  border: 1px solid var(--acc-line);
  border-radius: 999px;
  background: var(--acc-soft);
  color: var(--acc);
  font-size: .75rem;
  font-weight: 700;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.bloque-mas {
  flex: none;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: var(--s-muted);
  stroke-width: 2;
  stroke-linecap: round;
  transition: transform .3s ease, stroke .2s;
}
.bloque.abierto .bloque-mas { transform: rotate(45deg); stroke: var(--acc); }

.bloque-body {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows .3s ease, visibility 0s linear .3s;
}
.bloque.abierto .bloque-body {
  grid-template-rows: 1fr;
  visibility: visible;
  transition: grid-template-rows .3s ease, visibility 0s;
}
.bloque-body-inner { min-height: 0; overflow: hidden; padding: 0 10px; border-top: 1px solid transparent; }
.bloque.abierto .bloque-body-inner { padding-bottom: 10px; border-top-color: var(--s-line); padding-top: 10px; }

.bloque-lista { display: flex; flex-direction: column; gap: 8px; }
.bloque-vacio { padding: 8px 6px; color: var(--s-muted); font-size: .85rem; }
.bloque-body-inner > .admin-edit-tools { margin-top: 12px; }

/* Ejercicio dentro de un bloque: miniatura + nombre + series */
.bloque .ejercicio-item { background: var(--s-surface); }
.bloque .ejercicio-item.active { background: #1c1c1c; }
.bloque .ejercicio-header { gap: 12px; min-height: 76px; padding: 10px 12px 10px 10px; }

.ejercicio-thumb {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 52px;
  overflow: hidden;
  background: #0b0b0b;
  border: 1px solid var(--s-line);
  border-radius: 10px;
}
.ejercicio-thumb img { width: 100%; height: 100%; object-fit: cover; }
.ejercicio-thumb svg { width: 20px; height: 20px; fill: var(--s-muted); }

.ejercicio-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.ejercicio-info .ejercicio-nombre { flex: none; }
.ejercicio-meta {
  color: var(--acc);
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .04em;
  font-variant-numeric: tabular-nums;
}

/* Superserie: sub-encabezado + ejercicios agrupados */
.superserie { display: flex; flex-direction: column; gap: 8px; padding: 10px 0 2px; }
.superserie-label {
  padding: 0 4px;
  color: var(--s-muted);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.superserie-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 10px;
  border-left: 2px solid var(--acc-line);
}

/* Semana completa: bloques */
.resumen-bloque { padding-top: 14px; }
.resumen-bloque-titulo {
  display: block;
  margin-bottom: 2px;
  color: var(--s-muted);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
}

@media (prefers-reduced-motion: reduce) {
  .bloque, .bloque-mas, .bloque-body { transition: none; }
}

/* ============================================================
   IDEAS DE COMIDAS + BIBLIOTECA DE VIDEOS (contenido editable por el admin)
   ============================================================ */

/* Elementos que solo ve el administrador */
.admin-only { display: none !important; }
body.is-admin .admin-only { display: flex !important; }

/* Tarjeta de idea: se ve como una tarjeta normal de la biblioteca, con foto de fondo si la tiene */
.idea-tile { min-height: 150px; overflow: hidden; }
.idea-tile .idea-foto {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: var(--foto-filtro, none);
}
.idea-tile .lib-num,
.idea-tile .lib-name { position: relative; z-index: 1; overflow-wrap: anywhere; }
.idea-tile .lib-go { z-index: 1; }
.idea-tile.con-foto .lib-num { color: rgba(255, 255, 255, .75); }
.idea-tile.con-foto .lib-name { text-shadow: 0 2px 12px rgba(0, 0, 0, .55); }
.idea-tile.con-foto .lib-go { background: rgba(13, 13, 13, .6); border-color: rgba(255, 255, 255, .2); }

/* Casilla "Agregar idea" (admin): conserva el estilo punteado */
.lib-tile.add.admin-only { flex-direction: column; }

.ideas-vacio,
.videos-vacio {
  margin: 0 4px 12px;
  padding: 18px;
  border: 1px dashed #3a3a3a;
  border-radius: 14px;
  color: var(--s-muted);
  font-size: .85rem;
  line-height: 1.45;
  text-align: center;
}
.videos-vacio { margin: 0 0 12px; }

/* Detalle de una idea: usa la misma tarjeta que el plato del día */
.view-idea { max-width: 720px; margin: 0 auto; }
.view-idea.hidden { display: none !important; }

/* Videos de un grupo muscular */
.view-muscle-videos > .admin-edit-tools { margin: 0 0 14px; }
.media-container .video-box { margin: 0; height: 100%; border-radius: 0; }
.media-placeholder.con-thumb { background: rgba(0, 0, 0, .38); color: #fff; text-shadow: 0 1px 8px rgba(0, 0, 0, .7); }
.media-placeholder:focus-visible { outline: 2px solid var(--s-text); outline-offset: -4px; }
.media-card .admin-edit-tools { margin-top: 12px; }

/* Modales nuevos */
#editIdeaModal,
#editVideoModal {
  z-index: 9999;
  align-items: flex-end;
  -webkit-backdrop-filter: blur(4px);
          backdrop-filter: blur(4px);
}
#editIdeaModal.active-modal,
#editVideoModal.active-modal { display: flex !important; }
#editVideoModal { --acc: #ff3b30; --acc-ink: #ffffff; }
#editIdeaModal { --acc: #34c759; --acc-ink: #06130a; }
