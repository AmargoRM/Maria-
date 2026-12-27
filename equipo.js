'use strict';
const ROL = document.body.dataset.rol;
const VE = ROL === 'cocina' ? ['recibido', 'cocinando', 'listo', 'en_camino'] : ['cocinando', 'listo', 'en_camino'];
const tarjetas = new Map(); // id -> { el, soltarChat }
let gpsId = null, gpsPedido = null, ultimoEnvio = 0, vistos = null, cocina = CFG.cocina;

function abrir() {
  $('#login').hidden = true; $('#panel').hidden = false;
  $('#panel').innerHTML = (ROL === 'cocina' ? '<button class="sec" id="fijar">📍 Fijar aquí la ubicación de la cocina</button>' : '')
    + '<p id="vacio" class="nota">No hay pedidos activos.</p><div id="pedidos"></div>';
  $('#fijar')?.addEventListener('click', async () => {
    if (!confirm('¿Está físicamente en la cocina? Esto mueve el centro de la zona de 5 km.')) return;
    try { await DB.ponerCocina(await ubicar()); alert('Ubicación guardada.'); } catch { alert('No se pudo leer o guardar la ubicación.'); }
  });
  DB.verCocina(c => cocina = c);
  DB.verTodos(pintar);
}

function botones(p) {
  if (ROL === 'cocina') return { ...(esRetiro(p) && { listo: ['entregado', 'Marcar retirado'] }), recibido: ['cocinando', 'Empezar a cocinar'], cocinando: ['listo', 'Marcar listo'] }[p.estado];
  return { listo: ['en_camino', 'Salir a entregar'], en_camino: ['entregado', 'Marcar entregado'] }[p.estado];
}

function pintar(pedidos) {
  const activos = lista(pedidos).filter(p => VE.includes(p.estado) && !(ROL === 'repartidor' && esRetiro(p))).sort((a, b) => a.creado - b.creado);
  if (vistos && activos.some(p => !vistos.has(p.id))) pitar();
  vistos = new Set(activos.map(p => p.id));
  for (const [id, t] of tarjetas) if (!vistos.has(id)) { t.soltar(); t.el.remove(); tarjetas.delete(id); }
  for (const p of activos) {
    let t = tarjetas.get(p.id);
    if (!t) {
      // El chat se crea una sola vez para no borrar lo que se está escribiendo.
      const el = document.createElement('article'); el.className = 'tarjeta';
      el.innerHTML = `<div class="datos"></div><details><summary>Chat con el cliente</summary>${htmlChat(p.id, ROL)}</details>`;
      $('#pedidos').append(el);
      let n = null;
      const soltar = DB.verChat(p.id, c => {
        pintarChat(el.querySelector('.chat'), c, ROL);
        const total = lista(c).length;
        if (n !== null && total > n && lista(c).some(m => m.de === 'cliente')) { el.querySelector('details').open = true; pitar(); }
        n = total;
      });
      tarjetas.set(p.id, t = { el, soltar });
    }
    const u = punto(p.ubic), b = botones(p), d = u && km(cocina, u);
    const aviso = `Hola ${p.nombre}, su pedido #${p.id.slice(-5)} de ${CFG.nombre} está: ${textoEstado(p)}.`;
    t.el.querySelector('.datos').innerHTML = `<h2>#${esc(p.id.slice(-5))} · ${textoEstado(p)}</h2>
      <p><b>${esRetiro(p) ? '🛍️ RETIRO EN EL LOCAL' : '🛵 ENTREGA'}</b></p>
      <p><b>${esc(resumen(p.items))}</b></p>${p.nota ? `<p class="nota">📝 ${esc(p.nota)}</p>` : ''}
      <p>${esc(p.nombre)} · ${esc(p.telefono)}${esRetiro(p) ? '' : '<br>' + esc(p.senas)}</p>
      <p>${colones(totalDe(p.items))} · ${esc(p.pago)}</p>
      <p class="nota ${p.pagado ? 'ok' : 'mal'}">${p.pagado ? '✅ Pago recibido' : 'Sin pagar' + (p.ref ? ` · comprobante ${esc(p.ref)}: revíselo en su banco` : '')}</p>
      ${esRetiro(p) ? '' : `<p class="nota ${u && d <= CFG.radioKm ? 'ok' : 'mal'}">${u ? `A ${d.toFixed(1)} km` + (d > CFG.radioKm ? ' · FUERA DE ZONA' : '') : 'Sin GPS: confirmar que esté en la zona'}</p>`}
      <div class="fila">${p.pagado ? '' : `<button class="sec" data-pagar="${esc(p.id)}">💰 Confirmar pago</button>`}
      ${b ? `<button data-estado="${b[0]}" data-id="${esc(p.id)}">${b[1]}</button>` : ''}
      <a class="btn wa" target="_blank" rel="noopener" href="${esc(waCliente(p, aviso))}">WhatsApp</a>
      ${ROL === 'repartidor' && u ? `<a class="btn sec" target="_blank" rel="noopener" href="${mapsURL(u)}">Ruta</a>` : ''}
      ${ROL === 'cocina' && p.estado === 'recibido' ? `<button class="sec" data-estado="cancelado" data-id="${esc(p.id)}">Cancelar</button>` : ''}</div>`;
  }
  $('#vacio').hidden = activos.length > 0;
  if (ROL === 'repartidor') seguirGPS(activos.filter(p => p.estado === 'en_camino').map(p => p.id));
}

// Mientras haya entregas en camino, se comparte la posición del repartidor.
function seguirGPS(ids) {
  gpsPedido = ids;
  if (ids.length && gpsId === null && navigator.geolocation) {
    gpsId = navigator.geolocation.watchPosition(pos => {
      if (Date.now() - ultimoEnvio < 5000) return;
      ultimoEnvio = Date.now();
      const rep = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      gpsPedido.forEach(id => DB.actualizar(id, { rep }).catch(console.warn));
    }, () => alert('Active el GPS para que el cliente lo vea en el mapa.'), { enableHighAccuracy: true });
    navigator.wakeLock?.request('screen').catch(() => {});
  } else if (!ids.length && gpsId !== null) {
    navigator.geolocation.clearWatch(gpsId); gpsId = null;
  }
}

document.addEventListener('click', async e => {
  const pagar = e.target.closest('button[data-pagar]');
  if (pagar) {
    if (confirm('¿Ya vio la plata en el banco o la tiene en la mano?')) DB.actualizar(pagar.dataset.pagar, { pagado: true }).catch(() => alert('No se pudo actualizar.'));
    return;
  }
  const b = e.target.closest('button[data-estado]'); if (!b) return;
  const estado = b.dataset.estado;
  if (['entregado', 'cancelado'].includes(estado) && !confirm(`¿Marcar como ${estado}?`)) return;
  pitar.a ||= new AudioContext();
  const patch = { estado };
  if (estado === 'entregado') patch.rep = null;
  try { await DB.actualizar(b.dataset.id, patch); } catch { alert('No se pudo actualizar.'); }
});

$('#login').onsubmit = async e => {
  e.preventDefault();
  try { await DB.entrarEquipo($('#correo').value, $('#clave').value); pitar.a = new AudioContext(); abrir(); }
  catch (err) { alert('No se pudo entrar: ' + err.message); }
};

if (!DB.real) { $('#aviso').hidden = false; $('#aviso').textContent = 'MODO PRUEBA: sin contraseña, y solo ve pedidos hechos en este mismo aparato.' + (fbFalta.length ? ` Firebase no conectó: en firebase-config.js falta ${fbFalta.join(', ')}.` : ' Para activarlo, siga ENTREGA.md.'); abrir(); }
else DB.sesionEquipo().then(si => si && abrir()).catch(console.warn);
