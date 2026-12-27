'use strict';
const ESTADOS = ['recibido', 'cocinando', 'listo', 'en_camino', 'entregado'];
const TXT = { recibido: '🧾 Recibido', cocinando: '👩‍🍳 Cocinando', listo: '🛍️ Listo', en_camino: '🛵 En camino', entregado: '✅ Entregado', cancelado: '❌ Cancelado' };

// El retiro en el local no pasa por "En camino".
const esRetiro = p => p.tipo === 'retiro';
const pasosDe = p => esRetiro(p) ? ESTADOS.filter(s => s !== 'en_camino') : ESTADOS;
const textoEstado = (p, s = p.estado) => esRetiro(p) ? { ...TXT, listo: '🛍️ Listo para retirar', entregado: '✅ Retirado' }[s] : TXT[s];

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const colones = n => '₡' + Number(n).toLocaleString('es-CR');
const lista = o => Object.entries(o || {}).map(([id, v]) => ({ id, ...v }));

// Los precios se calculan siempre desde el menú: no se confía en lo que envía el cliente.
const lineas = items => lista(items).map(i => { const m = CFG.menu.find(x => x.id === i.id); return m && { ...m, q: Math.max(0, Math.min(20, Number(i.q) || 0)) }; }).filter(Boolean);
const totalDe = items => lineas(items).reduce((s, i) => s + i.p * i.q, 0);
const resumen = items => lineas(items).map(i => `${i.q} × ${i.n}`).join(', ');

function km(a, b) { // distancia en línea recta ("a la redonda")
  const r = x => x * Math.PI / 180, dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const punto = p => p && Number.isFinite(p.lat) && Number.isFinite(p.lng) ? p : null;
const ubicar = () => new Promise((ok, no) => navigator.geolocation
  ? navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), no, { enableHighAccuracy: true, timeout: 15000 })
  : no(new Error('Sin GPS')));

const wa = (num, texto) => `https://wa.me/${String(num).replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
const waCliente = (p, texto) => wa('506' + String(p.telefono).replace(/\D/g, '').slice(-8), texto);
const mapsURL = u => `https://www.google.com/maps/dir/?api=1&destination=${u.lat},${u.lng}`;

function crearMapa(el, centro) {
  if (!window.L) return null;
  const m = L.map(el).setView([centro.lat, centro.lng], 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(m);
  return m;
}
const marca = (m, p, color, texto) => L.circleMarker([p.lat, p.lng], { radius: 9, color: '#fff', weight: 2, fillColor: color, fillOpacity: 1 }).bindTooltip(texto, { permanent: true, direction: 'top' }).addTo(m);

function pitar() {
  try {
    const a = pitar.a || (pitar.a = new AudioContext()), o = a.createOscillator();
    o.frequency.value = 880; o.connect(a.destination); o.start(); o.stop(a.currentTime + .35);
  } catch { /* sin sonido */ }
}

/* ---------- Chat de un pedido ---------- */
function htmlChat(id, yo) {
  return `<div class="chat" data-id="${esc(id)}"><div class="msgs"></div>
    <form data-chat="${esc(id)}" data-yo="${yo}"><input maxlength="300" placeholder="Escriba un mensaje" required><button>Enviar</button></form></div>`;
}
function pintarChat(el, msgs, yo) {
  const c = el.querySelector('.msgs');
  c.innerHTML = lista(msgs).sort((a, b) => a.t - b.t).map(m =>
    `<p class="${m.de === yo ? 'yo' : ''}"><small>${esc(m.de)}</small>${esc(m.texto)}</p>`).join('');
  c.scrollTop = c.scrollHeight;
}
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-chat]');
  if (!f) return;
  e.preventDefault();
  const i = f.querySelector('input');
  DB.enviarChat(f.dataset.chat, { de: f.dataset.yo, texto: i.value.trim(), t: Date.now() }).catch(() => alert('No se envió el mensaje'));
  i.value = '';
});

/* ---------- Datos: Firebase (real) o localStorage (prueba) ---------- */
// Si la configuración falta o está incompleta, la página sigue vendiendo por WhatsApp.
const FB = typeof firebaseConfig === 'undefined' ? null : firebaseConfig;
const fbFalta = FB ? ['apiKey', 'projectId', 'databaseURL'].filter(k => !FB[k]) : [];
if (fbFalta.length) console.warn('firebase-config.js incompleto. Falta: ' + fbFalta.join(', '));
const DB = FB && !fbFalta.length ? dbFirebase() : dbPrueba();

function dbPrueba() {
  const K = 'lsf_prueba', oyentes = [];
  const leer = () => JSON.parse(localStorage.getItem(K) || '{"pedidos":{},"chat":{}}');
  const avisar = () => oyentes.forEach(f => f());
  const cambiar = f => { const d = leer(); f(d); localStorage.setItem(K, JSON.stringify(d)); avisar(); };
  const oir = (sel, cb) => { const f = () => cb(sel(leer())); oyentes.push(f); f(); return () => oyentes.splice(oyentes.indexOf(f), 1); };
  addEventListener('storage', e => e.key === K && avisar());
  const nuevo = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  return {
    real: false,
    listo: Promise.resolve(),
    entrarEquipo: async () => {},
    sesionEquipo: async () => true,
    crearPedido: async p => { const id = nuevo(); cambiar(d => d.pedidos[id] = { ...p, uid: 'yo' }); return id; },
    verPedido: (id, cb) => oir(d => d.pedidos[id] || null, cb),
    verTodos: cb => oir(d => d.pedidos, cb),
    actualizar: async (id, patch) => cambiar(d => { const p = d.pedidos[id]; for (const [k, v] of Object.entries(patch)) v === null ? delete p[k] : p[k] = v; }),
    verChat: (id, cb) => oir(d => d.chat[id] || {}, cb),
    enviarChat: async (id, m) => cambiar(d => (d.chat[id] ||= {})[nuevo()] = m),
    verCocina: cb => oir(d => d.cocina || CFG.cocina, cb),
    ponerCocina: async pos => cambiar(d => d.cocina = pos),
  };
}

function dbFirebase() {
  const V = 'https://www.gstatic.com/firebasejs/13.5.1/';
  let A, D, auth, db;
  const listo = (async () => {
    const [app, a, d] = await Promise.all(['app', 'auth', 'database'].map(n => import(`${V}firebase-${n}.js`)));
    A = a; D = d;
    const x = app.initializeApp(FB);
    auth = A.getAuth(x); db = D.getDatabase(x);
    if (CFG.emulador) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); D.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
    await auth.authStateReady();
  })();
  const ref = r => D.ref(db, r);
  const oir = (r, cb, vacio = null) => {
    let off, cancelado = false;
    listo.then(() => { if (!cancelado) off = D.onValue(ref(r), s => cb(s.val() ?? vacio), e => console.warn(r, e.message)); });
    return () => { cancelado = true; off && off(); };
  };
  // Cada cliente recibe una identidad anónima: solo puede ver SUS pedidos.
  const anonimo = async () => { await listo; if (!auth.currentUser) await A.signInAnonymously(auth); return auth.currentUser.uid; };
  const esEquipo = async () => !!auth.currentUser && !auth.currentUser.isAnonymous && (await D.get(ref('staff/' + auth.currentUser.uid))).val() === true;
  return {
    real: true,
    listo,
    entrarEquipo: async (correo, clave) => {
      await listo; await A.signInWithEmailAndPassword(auth, correo, clave);
      if (!await esEquipo()) { await A.signOut(auth); throw new Error('Esta cuenta no es del equipo'); }
    },
    sesionEquipo: async () => { await listo; return esEquipo(); },
    crearPedido: async p => { const uid = await anonimo(), r = D.push(ref('pedidos')); await D.set(r, { ...p, uid }); return r.key; },
    verPedido: (id, cb) => oir('pedidos/' + id, cb),
    verTodos: cb => oir('pedidos', cb, {}),
    actualizar: (id, patch) => D.update(ref('pedidos/' + id), patch),
    verChat: (id, cb) => oir('chat/' + id, cb, {}),
    enviarChat: (id, m) => D.set(D.push(ref('chat/' + id)), m),
    verCocina: cb => oir('config/cocina', v => cb(v || CFG.cocina)),
    ponerCocina: pos => D.set(ref('config/cocina'), pos),
  };
}
