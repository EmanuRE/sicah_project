// global.js – Helpers y lógica de datos para módulo Admin
// Fecha: 13/05/2025

// ==== 1) API Base URL ====
const API_BASE_URL = 'http://localhost:3000/api';

// ==== 2) AUTENTICACIÓN ==== 
/**
 * Realiza el login y almacena el token JWT en localStorage.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} datos del usuario y token
 */
async function login(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Error de autenticación');
  }
  const data = await res.json();
  if (data.usuario.rol !== 'admin') {
    throw new Error('Acceso denegado. Solo administradores.');
  }
  localStorage.setItem('token', data.token);
  return data;
}

/**
 * Obtiene el token JWT almacenado.
 * @returns {string|null}
 */
function getToken() {
  return localStorage.getItem('token');
}

/**
 * Construye headers para peticiones autenticadas.
 * @param {boolean} includeJson - si debe incluir 'Content-Type: application/json'
 * @returns {object}
 */
function getHeadersAuth(includeJson = false) {
  const headers = {};
  if (includeJson) headers['Content-Type'] = 'application/json';
  headers['Authorization'] = 'Bearer ' + getToken();
  return headers;
}

/**
 * Redirige al login si no existe un token válido.
 */
function redirigirSiNoToken() {
  if (!getToken()) {
    showToast('warning', 'Sesión expirada. Por favor ingresa de nuevo.');
    window.location.href = 'login.html';
  }
}

// ==== 3) UTILIDADES ==== 
/**
 * Formatea una fecha ISO a locale es-GT.
 * @param {string} fechaStr
 * @returns {string}
 */
function formatearFecha(fechaStr) {
  const fecha = new Date(fechaStr);
  return fecha.toLocaleString('es-GT', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

/**
 * Muestra un toast usando SweetAlert2 o alert.
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {string} message
 */
function showToast(type, message) {
  if (window.Swal) {
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: type,
      title: message,
      showConfirmButton: false,
      timer: 3000
    });
  } else {
    alert(message);
  }
}

/**
 * Muestra un mensaje de error.
 * @param {string} msg
 */
function mostrarError(msg) {
  console.error(msg);
  showToast('error', msg);
}

// ==== 4) DASHBOARD ==== 
/**
 * Carga KPIs y construye el gráfico de usuario.
 */
async function cargarDashboard() {
  redirigirSiNoToken();
  try {
    const res = await fetch(
      `${API_BASE_URL}/reportes/dashboard`,
      { headers: getHeadersAuth() }
    );
    if (!res.ok) throw new Error('Error al obtener KPIs');
    const data = await res.json();
    document.getElementById('totalLecturas').innerText = data.total_lecturas;
    document.getElementById('anomalias').innerText     = data.con_anomalias;
    document.getElementById('promedio').innerText      = data.promedio_m3;

    const labels  = Object.keys(data.por_usuario);
    const valores = Object.values(data.por_usuario);
    new Chart(
      document.getElementById('graficoUsuarios'),
      {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Lecturas por fontanero',
            data: valores,
            backgroundColor: 'var(--primario-1)'
          }]
        }
      }
    );
  } catch (err) {
    mostrarError('No se pudo cargar el dashboard.');
  }
}

// ==== 5) MAPA ==== 
/**
 * Carga lecturas y añade marcadores al mapa Leaflet.
 */
async function cargarMapa() {
  redirigirSiNoToken();
  try {
    const res = await fetch(
      `${API_BASE_URL}/lecturas`,
      { headers: getHeadersAuth() }
    );
    if (!res.ok) throw new Error('Error al obtener lecturas geográficas');
    const lecturas = await res.json();
    const map = L.map('map').setView([14.6, -90.5], 13);
    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { attribution: '&copy; OpenStreetMap' }
    ).addTo(map);
    lecturas.forEach(l => {
      if (l.gps_lat && l.gps_lng) {
        L.marker([l.gps_lat, l.gps_lng])
         .addTo(map)
         .bindPopup(
           `<strong>Contador:</strong> ${l.contador_id}<br>` +
           `<strong>Valor:</strong> ${l.valor} m³<br>` +
           `<strong>Fecha:</strong> ${formatearFecha(l.fecha_toma)}`
         );
      }
    });
  } catch (err) {
    mostrarError('No se pudo cargar el mapa.');
  }
}

// ==== 6) REPORTES ==== 
/**
 * Construye query string para filtros de fechas.
 * @returns {string}
 */
function getRangoFechas() {
  const desde = document.getElementById('desde')?.value;
  const hasta = document.getElementById('hasta')?.value;
  const params = new URLSearchParams();
  if (desde) params.append('desde', desde);
  if (hasta) params.append('hasta', hasta);
  return params.toString() ? '?' + params.toString() : '';
}

/**
 * Descarga archivo Excel de lecturas.
 */
function descargarExcel() {
  redirigirSiNoToken();
  fetch(
    `${API_BASE_URL}/reportes/lecturas${getRangoFechas()}`,
    { headers: getHeadersAuth() }
  )
  .then(resp => resp.blob())
  .then(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'lecturas.xlsx';
    a.click();
  });
}

/**
 * Descarga archivo PDF de anomalías.
 */
function descargarPDF() {
  redirigirSiNoToken();
  fetch(
    `${API_BASE_URL}/reportes/anomalias${getRangoFechas()}`,
    { headers: getHeadersAuth() }
  )
  .then(resp => resp.blob())
  .then(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'anomalias.pdf';
    a.click();
  });
}
