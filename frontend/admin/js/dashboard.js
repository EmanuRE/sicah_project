// dashboard.js – Lógica de Dashboard alineada con tu HTML
// Fecha: 14/05/2025

document.addEventListener('DOMContentLoaded', () => {
  cargarDashboard();
  cargarRecientes({ page: 1 });
  setupTableSearch();
  setupPagination();
});

const ITEMS_PER_PAGE = 10;
let actualesDatos = [];
let paginaActual = 1;
let totalPaginas = 1;

async function cargarDashboard() {
  redirigirSiNoToken();

  try {
    // 1) Total de usuarios
    const resU = await fetch(`${API_BASE_URL}/usuarios`, { headers: getHeadersAuth() });
    const usuarios = await resU.json();
    document.getElementById('cardUsuarios').innerText = usuarios.length;

    // 2) Total de contadores
    const resC = await fetch(`${API_BASE_URL}/contadores`, { headers: getHeadersAuth() });
    const contadores = await resC.json();
    document.getElementById('cardContadores').innerText = contadores.length;

    // 3) Lecturas pendientes (por ejemplo, aquellas sin sincronizar)
    const resL = await fetch(`${API_BASE_URL}/lecturas`, { headers: getHeadersAuth() });
    const lecturas = await resL.json();
    const pendientes = lecturas.filter(l => l.estado_sync === 'offline').length;
    document.getElementById('cardLecturas').innerText = pendientes;

    // 4) Gráfico de lecturas mensuales
    const meses = {};
    lecturas.forEach(l => {
      const m = new Date(l.fecha_toma).toLocaleString('es-GT', { month: 'short' });
      meses[m] = (meses[m] || 0) + 1;
    });
    const labels = Object.keys(meses);
    const data = Object.values(meses);
    new Chart(document.getElementById('graficoLecturasMensuales'), {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Lecturas por mes',
          data,
          fill: false,
          tension: 0.2
        }]
      },
      options: {
        scales: {
          y: { beginAtZero: true }
        }
      }
    });

  } catch (err) {
    mostrarError('No se pudo cargar el dashboard: ' + err.message);
  }
}

/** El resto de tu dashboard.js sigue igual para la tabla... */
async function cargarRecientes({ page }) {
  redirigirSiNoToken();
  try {
    const res = await fetch(`${API_BASE_URL}/lecturas`, { headers: getHeadersAuth() });
    if (!res.ok) throw new Error('Error al obtener lecturas');
    const data = await res.json();
    actualesDatos = data;
    totalPaginas = Math.ceil(actualesDatos.length / ITEMS_PER_PAGE) || 1;
    paginaActual = page;
    renderTablePage();
    actualizarPageInfo();
  } catch (err) {
    mostrarError(err.message);
  }
}
function renderTablePage() { /* ... */ }
function setupTableSearch() { /* ... */ }
function setupPagination() { /* ... */ }
function actualizarPageInfo() { /* ... */ }
