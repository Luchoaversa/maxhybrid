/* GUÍA EXCLUSIVA: el PDF nunca se publica. El admin lo sube, se convierte en imágenes y se guarda en Firestore. */
(() => {
  if (!auth || !db) return;
  const $ = id => document.getElementById(id);
  const col = () => db.collection('guia');
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  let total = 0, turno = 0;

  async function cargarPortada() {
    total = 0;
    try {
      const meta = await col().doc('meta').get();
      total = meta.exists ? meta.data().paginas : 0;
      if (total) $('guiaImg').src = (await col().doc('p1').get()).data().img;
    } catch (e) { console.warn('No se pudo cargar la guía', e); total = 0; }
    $('guia').classList.toggle('con-guia', total > 0);
  }

  async function abrir() {
    if (!total) return;
    const mio = ++turno, hojas = $('guiaHojas');
    hojas.textContent = 'Cargando guía…';
    $('guiaVisor').hidden = false;
    document.body.style.overflow = 'hidden';
    const marca = auth.currentUser?.email || '';
    try {
      for (let i = 1; i <= total; i++) {
        const snap = await col().doc('p' + i).get();
        if (mio !== turno) return;
        if (i === 1) hojas.textContent = '';
        const hoja = document.createElement('div');
        hoja.className = 'guia-hoja';
        hoja.style.backgroundImage = `url(${snap.data().img})`;
        hoja.style.aspectRatio = snap.data().ratio;
        const sello = document.createElement('span');
        sello.textContent = marca;
        hoja.append(sello);
        hojas.append(hoja);
      }
    } catch (e) { hojas.textContent = 'No se pudo abrir la guía. Probá de nuevo.'; }
  }

  function cerrar() {
    turno++;
    $('guiaVisor').hidden = true;
    $('guiaHojas').textContent = '';
    document.body.style.overflow = '';
  }

  const cargarScript = src => new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = mal; document.head.append(s);
  });

  async function subir(file) {
    const estado = $('guiaEstado');
    try {
      estado.textContent = 'Preparando…';
      if (!window.pdfjsLib) await cargarScript(PDFJS + 'pdf.min.js');
      pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
      const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
      const anterior = total;
      for (let i = 1; i <= pdf.numPages; i++) {
        estado.textContent = `Subiendo página ${i} de ${pdf.numPages}…`;
        const page = await pdf.getPage(i);
        const vista = page.getViewport({ scale: 1200 / page.getViewport({ scale: 1 }).width });
        const c = document.createElement('canvas');
        c.width = vista.width; c.height = vista.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: vista }).promise;
        let q = 0.82, img = c.toDataURL('image/jpeg', q);
        while (img.length > 900000 && q > 0.3) img = c.toDataURL('image/jpeg', q -= 0.1);
        await col().doc('p' + i).set({ img, ratio: `${c.width} / ${c.height}` });
      }
      await col().doc('meta').set({ paginas: pdf.numPages });
      for (let i = pdf.numPages + 1; i <= anterior; i++) await col().doc('p' + i).delete();
      await cargarPortada();
      estado.textContent = 'Guía publicada.';
    } catch (e) {
      console.warn(e);
      estado.textContent = 'No se pudo subir. Revisá las reglas de Firebase y volvé a intentar.';
    }
  }

  $('guiaAbrir').addEventListener('click', abrir);
  $('guiaCerrar').addEventListener('click', cerrar);
  $('guiaArchivo').addEventListener('change', e => { if (e.target.files[0]) subir(e.target.files[0]); e.target.value = ''; });
  document.addEventListener('keydown', e => {
    if ($('guiaVisor').hidden) return;
    if (e.key === 'Escape') cerrar();
    if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c'].includes(e.key.toLowerCase())) e.preventDefault();
  });
  ['contextmenu', 'dragstart', 'copy', 'selectstart'].forEach(t =>
    [$('guia'), $('guiaVisor')].forEach(el => el.addEventListener(t, e => e.preventDefault())));
  auth.onAuthStateChanged(user => { cerrar(); if (user) cargarPortada(); else $('guia').classList.remove('con-guia'); });
})();