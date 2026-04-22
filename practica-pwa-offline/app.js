// ============ PARTE B: IndexedDB ============
const DB_NAME = 'pwa_db';
const STORE = 'alumnos';

function abrirDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { autoIncrement: true });
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

async function guardarAlumno(nombre, grupo) {
  const db = await abrirDB();
  const tx = db.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).add({ nombre, grupo, createdAt: Date.now() });
}

async function leerAlumnos() {
  const db = await abrirDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

async function borrarBD() {
  const db = await abrirDB();
  const tx = db.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).clear();
}

// ============ UI ============
async function render() {
  const lista = document.getElementById('lista');
  const datos = await leerAlumnos();
  lista.innerHTML = '';
  datos.forEach(a => {
    const li = document.createElement('li');
    li.textContent = `${a.nombre} – ${a.grupo}`;
    lista.appendChild(li);
  });
}

async function onGuardar() {
  const nombre = document.getElementById('nombre').value.trim();
  const grupo = document.getElementById('grupo').value.trim();
  if (!nombre || !grupo) return alert('Llena ambos campos');
  await guardarAlumno(nombre, grupo);
  render();
}

async function onBorrar() {
  await borrarBD();
  render();
}

// ============ Service Worker ============
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    await navigator.serviceWorker.register('./sw.js');
    console.log('SW registrado');
  });
}

render();