'use strict';
const carrito = {};
let ubic = null, cocina = CFG.cocina, mapa, mCocina, circulo, mYo, sueltos = [];

$('#nombre').textContent = CFG.nombre;
const textoMinimo = `${CFG.minimo} ${CFG.bebidaCuenta ? 'productos' : 'comidas'}`;
document.title = `${CFG.nombre} · Envío gratis en Santa Gertrudis`;
$('#titular').textContent = `Todo a ₡${CFG.precio}`;
$('#minimo').textContent = textoMinimo;
$('#direccion').textContent = CFG.direccion;
const busca = encodeURIComponent(CFG.buscarEnMapa);
$('#direccionRetiro').textContent = CFG.direccion;
document.querySelectorAll('[data-ir=waze]').forEach(a => a.href = `https://waze.com/ul?q=${busca}&navigate=yes`);
document.querySelectorAll('[data-ir=gmaps]').forEach(a => a.href = `https://www.google.com/maps/search/?api=1&query=${busca}`);
// Sin Firebase todo pasa por WhatsApp: se oculta lo que necesita conexión en vivo (clase "vivo").
if (!DB.real) document.body.classList.add('solo-wa');

const plato = id => CFG.menu.find(m => m.id === id);
const cantidad = (m, extra = '') => `<div class="cant ${extra}"><button type="button" data-q="-1" data-id="${m.id}" aria-label="Quitar ${esc(m.n)}">−</button><span data-n="${m.id}">${carrito[m.id] || 0}</span><button type="button" data-q="1" data-id="${m.id}" aria-label="Agregar ${esc(m.n)}">+</button></div>`;

function pintarMenu() {
  $('#menu').innerHTML = CFG.menu.map(m => `<article class="plato">
    <div class="foto"><img src="${esc(m.img)}" alt="${esc(m.n)}" loading="lazy"><button type="button" class="mas" data-q="1" data-id="${m.id}" aria-label="Agregar ${esc(m.n)}">+</button><span class="llevo" data-badge="${m.id}" hidden></span></div>
    <h3>${esc(m.n)}</h3><strong>${colones(m.p)}</strong>
    <button type="button" class="ver" data-ver="${m.id}">Ver más</button></article>`).join('');
  pintarTotal();
}

function abrirFicha(id) {
  const m = plato(id), f = $('#ficha');
  f.innerHTML = `<button type="button" class="cerrar" aria-label="Cerrar">✕</button><img src="${esc(m.img)}" alt="${esc(m.n)}">
    <div class="cuerpo"><h2>${esc(m.n)}</h2><p class="nota">${esc(m.d)}</p><h3>Ingredientes</h3><p>${esc(m.ing)}</p>
    <p class="nota">¿Tiene alguna alergia? Consulte antes de pedir. Imagen ilustrativa.</p>
    <div class="compra"><strong>${colones(m.p)}</strong>${cantidad(m)}</div><button type="button" class="principal cerrar-listo">Listo</button></div>`;
  f.showModal();
}

// Carrito de la pantalla "Su pedido".
function pintarCarrito() {
  const l = lineas(items());
  $('#carrito').innerHTML = l.length ? l.map(i => `<div class="linea"><img src="${esc(i.img)}" alt=""><div><b>${esc(i.n)}</b><small>${colones(i.p * i.q)}</small></div>${cantidad(i)}</div>`).join('')
    : '<p class="nota">Todavía no hay nada. <a href="#menu">Ver el menú</a></p>';
}

// Solo se actualizan los números, sin redibujar la pantalla.
function pintarTotal() {
  document.querySelectorAll('[data-n]').forEach(s => s.textContent = carrito[s.dataset.n] || 0);
  document.querySelectorAll('[data-badge]').forEach(s => { s.textContent = carrito[s.dataset.badge] || ''; s.hidden = !carrito[s.dataset.badge]; });
  const total = totalDe(items()), n = Object.values(carrito).reduce((a, q) => a + q, 0), falta = faltan();
  $('#total').textContent = colones(total);
  $('#barra').hidden = !n;
  $('#barra').innerHTML = `<span>Ver pedido (${n})</span><span>${falta > 0 ? `${falta === 1 ? 'Falta' : 'Faltan'} ${falta} ${CFG.bebidaCuenta ? 'producto' : 'comida'}${falta === 1 ? '' : 's'}` : colones(total)}</span>`;
}
const items = () => Object.fromEntries(Object.entries(carrito).filter(([, q]) => q > 0).map(([id, q]) => [id, { q }]));
// Cuántos productos faltan para llegar al pedido mínimo.
const faltan = () => Math.max(0, CFG.minimo - lineas(items()).filter(i => CFG.bebidaCuenta || !i.bebida).reduce((s, i) => s + i.q, 0));
document.addEventListener('click', e => {
  const ver = e.target.closest('[data-ver]');
  if (ver) return abrirFicha(ver.dataset.ver);
  if (e.target.closest('.cerrar, .cerrar-listo') || e.target === $('#ficha')) return $('#ficha').close();
  const q = e.target.closest('button[data-q]'); if (!q) return;
  const id = q.dataset.id;
  carrito[id] = Math.max(0, Math.min(20, (carrito[id] || 0) + Number(q.dataset.q)));
  pintarTotal();
  if (q.closest('#carrito') && !carrito[id]) pintarCarrito();
});

/* ---------- Pantallas: el botón "atrás" del teléfono también funciona ---------- */
let siguiendo = null;
function irA() {
  let v = location.hash.slice(1);
  const mio = localStorage.getItem('lsf_mio');
  if (v === 'seguir' && !mio) v = 'menu';
  if (v !== 'pedido' && v !== 'seguir') v = 'menu';
  $('#ficha').close();
  $('#vistaMenu').hidden = v !== 'menu';
  $('#vistaPedido').hidden = v !== 'pedido';
  $('#vistaSeguir').hidden = v !== 'seguir';
  $('#atras').hidden = v === 'menu';
  $('#ultimo').hidden = !mio;
  if (v === 'pedido') { pintarCarrito(); pintarTipo(); }
  if (v === 'seguir' && siguiendo !== mio) seguir(mio);
  scrollTo(0, 0);
}
addEventListener('hashchange', irA);

// Entrega pide GPS y señas; retiro no.
const retira = () => $('#form').elements.tipo.value === 'retiro';
function pintarTipo() {
  const r = retira();
  $('#datosRetiro').hidden = !r;
  $('#datosEntrega').hidden = r;
  $('#fSenas').disabled = r;
  if (!r) { mapa?.invalidateSize(); pintarZona(); }
}
document.querySelectorAll('[name=tipo]').forEach(i => i.onchange = pintarTipo);

function pintarZona() {
  if (mapa) {
    mCocina?.remove(); circulo?.remove(); mYo?.remove();
    mCocina = marca(mapa, cocina, '#e4572e', 'Cocina');
    circulo = L.circle([cocina.lat, cocina.lng], { radius: CFG.radioKm * 1000, color: '#e4572e', fillOpacity: .07 }).addTo(mapa);
    if (ubic) mYo = marca(mapa, ubic, '#1e88e5', 'Usted');
    mapa.fitBounds(circulo.getBounds());
  }
  if (!ubic) return;
  const d = km(cocina, ubic), dentro = d <= CFG.radioKm;
  $('#dist').className = 'nota ' + (dentro ? 'ok' : 'mal');
  $('#dist').textContent = dentro ? `✅ Está a ${d.toFixed(1)} km: envío gratis.` : `❌ Está a ${d.toFixed(1)} km: fuera de la zona de ${CFG.radioKm} km.`;
}
$('#gps').onclick = async () => {
  $('#dist').textContent = 'Buscando su ubicación…';
  try { ubic = await ubicar(); pintarZona(); }
  catch { $('#dist').textContent = 'No se pudo leer el GPS. Active la ubicación, permítala en el navegador y vuelva a intentar.'; }
};

const textoPedido = (id, p) => [`*Pedido ${CFG.nombre}* #${id.slice(-5)}`, resumen(p.items), `Total: ${colones(totalDe(p.items))} (${p.pago})`,
  `Nombre: ${p.nombre} · ${p.telefono}`, esRetiro(p) ? '*RETIRO EN EL LOCAL*' : `*ENTREGA* · Señas: ${p.senas}`, p.nota && `Nota: ${p.nota}`,
  !esRetiro(p) && (punto(p.ubic) ? `Ubicación: https://maps.google.com/?q=${p.ubic.lat},${p.ubic.lng}` : 'Ubicación GPS: no compartida')].filter(Boolean).join('\n');

$('#form').onsubmit = async e => {
  e.preventDefault();
  if (faltan()) return alert(`El pedido mínimo es de ${textoMinimo}.${CFG.bebidaCuenta ? '' : ' La gaseosa se cobra aparte y no cuenta.'}`);
  if (!retira() && !ubic) { $('#gps').scrollIntoView({ block: 'center' }); return alert('Toque "Usar mi ubicación" para enviarnos el punto de entrega. Si no funciona, active el GPS y permita la ubicación.'); }
  if (!retira() && km(cocina, ubic) > CFG.radioKm) return alert(`Está fuera de la zona de envío de ${CFG.radioKm} km.`);
  const p = { creado: Date.now(), estado: 'recibido', tipo: retira() ? 'retiro' : 'entrega', nombre: $('#fNombre').value.trim(), telefono: $('#fTel').value.trim(), senas: retira() ? 'Retira en el local' : $('#fSenas').value.trim(), nota: $('#fNota').value.trim(), pago: $('#fPago').value, items: items() };
  if (!retira()) p.ubic = ubic;
  $('#pedir').disabled = true;
  try {
    const id = await DB.crearPedido(p);
    localStorage.setItem('lsf_mio', id);
    // Este teléfono recuerda al cliente para el próximo pedido.
    localStorage.setItem('lsf_yo', JSON.stringify({ nombre: p.nombre, telefono: p.telefono, senas: $('#fSenas').value.trim() }));
    for (const k in carrito) delete carrito[k];
    pintarTotal();
    location.hash = 'seguir';
    if (!DB.real && CFG.whatsapp) location.href = wa(CFG.whatsapp, textoPedido(id, p));
  } catch (err) { console.error(err); alert('No se pudo guardar el pedido. Revise su internet.'); }
  $('#pedir').disabled = false;
};

/* ---------- Seguimiento en vivo ---------- */
function seguir(id) {
  sueltos.forEach(f => f()); sueltos = [];
  siguiendo = id;
  const v = $('#vistaSeguir');
  v.innerHTML = `<div class="tarjeta"><h2>Su pedido #${esc(id.slice(-5))}</h2><p class="solo">Toque <b>Enviar</b> en WhatsApp para que su pedido llegue. Le respondemos por ahí. Si paga por SINPE, mande el comprobante en el mismo chat.</p><ol class="vivo" id="pasos"></ol><p id="detalle"></p><p id="pago" class="nota"></p><p class="vivo" id="estadoPago"></p>
    <form class="vivo" id="fRef" hidden><label>Número de comprobante SINPE<input id="ref" inputmode="numeric" maxlength="30" required></label><button class="sec">Enviar comprobante</button></form>
    <a class="btn wa" id="waPedido" target="_blank" rel="noopener">Enviar pedido por WhatsApp</a></div>
    <div class="tarjeta vivo" id="cajaRep"><h2>Repartidor en vivo</h2><p id="rep" class="nota">Aparecerá en el mapa cuando vaya en camino.</p><div id="mapaRep" class="mapa"></div></div>
    <div class="tarjeta vivo"><h2>Chat con la soda</h2>${htmlChat(id, 'cliente')}</div>
    <a class="btn sec ancho" href="#menu">Volver al menú</a>`;
  $('#fRef').onsubmit = e => {
    e.preventDefault();
    DB.actualizar(id, { ref: $('#ref').value.trim() }).catch(() => alert('No se pudo enviar el comprobante.'));
  };
  const m = DB.real ? crearMapa($('#mapaRep'), cocina) : null; let mRep, mCasa;
  sueltos.push(DB.verPedido(id, p => {
    if (!p) return;
    const pasos = pasosDe(p), actual = pasos.indexOf(p.estado);
    $('#cajaRep').hidden = esRetiro(p);
    $('#pasos').innerHTML = p.estado === 'cancelado' ? `<li class="on">${TXT.cancelado}</li>` : pasos.map((s, i) => `<li class="${i <= actual ? 'on' : ''}">${textoEstado(p, s)}</li>`).join('');
    $('#detalle').textContent = `${resumen(p.items)} · ${colones(totalDe(p.items))}`;
    $('#pago').textContent = p.pago === 'SINPE Móvil' && CFG.sinpe ? `SINPE Móvil al ${CFG.sinpe}` : `Pago: ${p.pago}`;
    $('#estadoPago').classList.toggle('ok', !!p.pagado);
    $('#estadoPago').textContent = p.pagado ? '✅ Pago recibido' : p.ref ? `Comprobante ${p.ref} enviado. Falta que lo confirmen.` : 'Pago pendiente';
    $('#fRef').hidden = !!(p.pagado || p.ref || p.pago !== 'SINPE Móvil' || p.estado === 'cancelado');
    const w = $('#waPedido');
    if (CFG.whatsapp) w.href = wa(CFG.whatsapp, textoPedido(id, p));
    else { w.textContent = 'Falta configurar el WhatsApp del negocio'; w.removeAttribute('href'); }
    if (!m) return;
    if (punto(p.ubic) && !mCasa) { mCasa = marca(m, p.ubic, '#1e88e5', 'Usted'); m.setView([p.ubic.lat, p.ubic.lng], 14); }
    const r = punto(p.rep);
    if (r) {
      mRep ? mRep.setLatLng([r.lat, r.lng]) : mRep = marca(m, r, '#2e9e5b', '🛵 Repartidor');
      m.panTo([r.lat, r.lng]);
      $('#rep').textContent = punto(p.ubic) ? `Está a ${km(r, p.ubic).toFixed(1)} km de usted.` : 'Va en camino.';
    } else { mRep?.remove(); mRep = null; }
  }));
  sueltos.push(DB.verChat(id, c => pintarChat(v.querySelector('.chat'), c, 'cliente')));
}

const yo = JSON.parse(localStorage.getItem('lsf_yo') || 'null');
if (yo) { $('#fNombre').value = yo.nombre; $('#fTel').value = yo.telefono; $('#fSenas').value = yo.senas; }
mapa = crearMapa($('#mapa'), cocina);
pintarMenu();
pintarZona();
DB.verCocina(c => { cocina = c; pintarZona(); });
irA();
