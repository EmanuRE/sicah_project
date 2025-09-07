// mapa.js – Inicialización de mapa con Leaflet
// Fecha: 13/05/2025

document.addEventListener('DOMContentLoaded', () => {
  redirigirSiNoToken();
  iniciarMapa();
});

/**
 * Crea y configura el mapa, luego carga marcadores de lecturas
 */
async function iniciarMapa() {
  try {
    // Centro aproximado (ajusta coordenadas si es necesario)
    const center = [14.613, -90.535];
    const map = L.map('map').setView(center, 13);

    // Capa base OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Fetch de datos de lecturas
    const res = await fetch(`${API_BASE_URL}/lecturas`, {
      headers: getHeadersAuth()
    });
    if (!res.ok) throw new Error('Error al obtener datos del mapa');
    const lecturas = await res.json();

    // Añade marcadores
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
    mostrarError(err.message || 'Error al cargar datos del mapa');
  }
}
