// frontend/admin/js/reportes.js
// reportes.js – Lógica de filtros y exportación
// Fecha: 14/05/2025

document.addEventListener('DOMContentLoaded', () => {
  redirigirSiNoToken();
  cargarReportes({ page: 1 });
  setupReportSearch();
  setupReportPagination();
  document.getElementById('btnExportExcel').addEventListener('click', exportarExcel);
  document.getElementById('btnExportPDF').addEventListener('click', exportarPDF);
});

const ITEMS_PER_PAGE = 10;
let reportesDatos = [];
let paginaActualReportes = 1;
let totalPaginasReportes = 1;

/**
 * Carga las lecturas desde /api/lecturas y prepara paginación.
 */
async function cargarReportes({ page }) {
  try {
    const desde = document.getElementById('desde').value;
    const hasta = document.getElementById('hasta').value;
    const params = new URLSearchParams();
    if (desde) params.append('desde', desde);
    if (hasta) params.append('hasta', hasta);

    // 👉 Apunta a /lecturas, que devuelve JSON
    const res = await fetch(
      `${API_BASE_URL}/lecturas?${params.toString()}`,
      { headers: getHeadersAuth() }
    );
    if (!res.ok) throw new Error('Error al cargar reportes');
    reportesDatos = await res.json();

    totalPaginasReportes = Math.ceil(reportesDatos.length / ITEMS_PER_PAGE) || 1;
    paginaActualReportes = page;
    renderPaginaReportes();
    updateReportPageInfo();
  } catch (err) {
    mostrarError(err.message);
  }
}

/**
 * Renderiza la tabla en la página actual.
 */
function renderPaginaReportes() {
  const tbody = document.getElementById('tablaReportesBody');
  tbody.innerHTML = '';
  const start = (paginaActualReportes - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  reportesDatos.slice(start, end).forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.contador_id}</td>
      <td>${r.valor}</td>
      <td>${r.usuario_nombre}</td>
      <td>${formatearFecha(r.fecha_toma)}</td>
      <td>${r.observacion || '—'}</td>
    `;
    tbody.appendChild(tr);
  });
}

/**
 * Configura la búsqueda en la tabla de reportes.
 */
function setupReportSearch() {
  const input = document.querySelector('.data-table-search');
  input.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    reportesDatos = reportesDatos.filter(r =>
      r.contador_id.toString().includes(q) ||
      r.usuario_nombre.toLowerCase().includes(q) ||
      formatearFecha(r.fecha_toma).toLowerCase().includes(q) ||
      (r.observacion || '').toLowerCase().includes(q)
    );
    totalPaginasReportes = Math.ceil(reportesDatos.length / ITEMS_PER_PAGE) || 1;
    paginaActualReportes = 1;
    renderPaginaReportes();
    updateReportPageInfo();
  });
}

/**
 * Configura los botones de paginación.
 */
function setupReportPagination() {
  document.querySelector('.data-table-prev').addEventListener('click', () => {
    if (paginaActualReportes > 1) {
      paginaActualReportes--;
      renderPaginaReportes();
      updateReportPageInfo();
    }
  });
  document.querySelector('.data-table-next').addEventListener('click', () => {
    if (paginaActualReportes < totalPaginasReportes) {
      paginaActualReportes++;
      renderPaginaReportes();
      updateReportPageInfo();
    }
  });
}

/**
 * Actualiza el indicador de página actual y total.
 */
function updateReportPageInfo() {
  document.getElementById('pageReportes').innerText = paginaActualReportes;
  document.getElementById('pagesReportes').innerText = totalPaginasReportes;
}

/**
 * Exporta los datos cargados a un archivo Excel (cliente-side).
 */
function exportarExcel() {
  const ws = XLSX.utils.json_to_sheet(reportesDatos);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Reportes');
  XLSX.writeFile(wb, 'reportes_lecturas.xlsx');
}

/**
 * Exporta los datos cargados a un archivo PDF (cliente-side).
 */
function exportarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text('Reportes de Lecturas', 14, 16);
  const rows = reportesDatos.map(r => [
    r.contador_id,
    r.valor,
    r.usuario_nombre,
    formatearFecha(r.fecha_toma),
    r.observacion || '—'
  ]);
  doc.autoTable({
    head: [['Contador', 'Valor', 'Fontanero', 'Fecha', 'Observación']],
    body: rows,
    startY: 20
  });
  doc.save('reportes_lecturas.pdf');
}
