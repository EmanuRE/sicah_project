// js/ui.js

document.addEventListener('DOMContentLoaded', async () => {
  await renderizarLecturasPendientes();
});

// Carga y renderiza todas las lecturas almacenadas offline
async function renderizarLecturasPendientes() {
  const contenedor = document.getElementById('lecturas-pendientes');
  if (!contenedor) return;

  // Limpiar contenido previo
  contenedor.innerHTML = '';

  // Obtener lecturas locales
  const lecturas = await indexedDBLecturas.getAll();

  if (lecturas.length === 0) {
    contenedor.innerHTML = '<p>No hay lecturas pendientes.</p>';
    return;
  }

  // Cargar la plantilla HTML
  const templateHTML = await fetch('components/lectura-card.html').then(r => r.text());
  const templateElement = document.createElement('div');
  templateElement.innerHTML = templateHTML;
  const template = templateElement.querySelector('#plantilla-lectura-card');

  // Renderizar cada lectura
  lecturas.forEach(lectura => {
    const clone = template.content.cloneNode(true);

    clone.querySelector('.contador_id').textContent = lectura.contador_id;
    clone.querySelector('.valor').textContent = lectura.valor;
    clone.querySelector('.fecha_toma').textContent = formatearFecha(lectura.fecha_toma);
    clone.querySelector('.observacion').textContent = lectura.observacion || '—';
    clone.querySelector('.foto').src = lectura.foto_base64;

    contenedor.appendChild(clone);
  });
}
