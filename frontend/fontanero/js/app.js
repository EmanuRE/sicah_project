// js/app.js

document.addEventListener('DOMContentLoaded', async () => {
  // Verificar sesión válida
  const usuario_id = parseInt(localStorage.getItem('usuario_id') || '0');
  if (!usuario_id) {
    alert('⚠️ Sesión inválida. Inicia sesión nuevamente.');
    window.location.href = 'login.html';
    return;
  }

  // 1) Cargar y mostrar header
  await cargarHeader();
  mostrarNombreUsuario();

  // 2) Control para el icono de perfil (solo en páginas que tengan dropdown)
  document.getElementById('profileBtn')?.addEventListener('click', () => {
    document.getElementById('profileMenu')?.classList.toggle('show');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.profile-dropdown')) {
      document.getElementById('profileMenu')?.classList.remove('show');
    }
  });

  // 3) Lógica específica de la página de captura de lectura
  const contadorInput    = document.getElementById('contador_id');
  const valorInput       = document.getElementById('valor');
  const observacionInput = document.getElementById('observacion');
  const fotoInput        = document.getElementById('foto');
  const btnGuardar       = document.getElementById('btnGuardar');
  const btnSync          = document.getElementById('btnSync');
  const spanModo         = document.getElementById('modo');
  const spanPendientes   = document.getElementById('pendientes');

  if (btnGuardar && btnSync) {
    // Función para actualizar estado online/offline y conteo
    function actualizarEstado() {
      const modo = navigator.onLine ? 'Conectado' : 'Desconectado';
      spanModo.innerText = modo;
      contarPendientes();
    }

    async function contarPendientes() {
      const total = await indexedDBLecturas.count();
      spanPendientes.innerText = total;
    }

    // Guardar lectura offline en IndexedDB
    async function guardarLectura() {
      const contador_id = parseInt(contadorInput.value);
      const valor      = parseFloat(valorInput.value);
      const observacion= observacionInput.value;
      const archivo    = fotoInput.files[0];

      if (!contador_id || !valor || !archivo) {
        alert('Todos los campos obligatorios deben estar llenos');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = async () => {
        const lectura = {
          contador_id,
          usuario_id,
          valor,
          observacion,
          fecha_toma: new Date().toISOString(),
          gps_lat: null,
          gps_lng: null,
          foto_base64: reader.result,
          estado_sync: 'offline',
          origen: 'movil'
        };

        // Intentar geolocalización
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(async pos => {
            lectura.gps_lat = pos.coords.latitude;
            lectura.gps_lng = pos.coords.longitude;
            await indexedDBLecturas.add(lectura);
            alert('Lectura guardada localmente');
            limpiarFormulario();
            actualizarEstado();
          }, async () => {
            await indexedDBLecturas.add(lectura);
            alert('Lectura guardada sin GPS');
            limpiarFormulario();
            actualizarEstado();
          });
        } else {
          await indexedDBLecturas.add(lectura);
          alert('Lectura guardada sin GPS');
          limpiarFormulario();
          actualizarEstado();
        }
      };
      reader.readAsDataURL(archivo);
    }

    // Sincronizar lecturas pendientes al backend
    async function sincronizarLecturas() {
      const token    = localStorage.getItem('token');
      const lecturas = await indexedDBLecturas.getAll();

      for (const lectura of lecturas) {
        const res = await fetch(`${API_BASE_URL}/lecturas`, {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type':  'application/json'
          },
          body: JSON.stringify({
            ...lectura,
            foto_url: lectura.foto_base64
          })
        });

        if (res.ok) {
          await indexedDBLecturas.delete(lectura.id);
        }
      }

      alert('Lecturas sincronizadas');
      actualizarEstado();
    }

    function limpiarFormulario() {
      contadorInput.value    = '';
      valorInput.value       = '';
      observacionInput.value = '';
      fotoInput.value        = '';
    }

    // Eventos
    btnGuardar.addEventListener('click', guardarLectura);
    btnSync.addEventListener('click', sincronizarLecturas);
    window.addEventListener('online', () => {
      actualizarEstado();
      sincronizarLecturas();
    });
    window.addEventListener('offline', actualizarEstado);

    // Estado inicial
    actualizarEstado();
  }

  // 4) Logout (disponible en todas las páginas)
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'login.html';
  });
});

// ─── Funciones globales para inyectar el header ─────────────────────────────────

/**
 * Descarga e inyecta el header reutilizable.
 */
async function cargarHeader() {
  const container = document.getElementById('header-container');
  if (!container) return;
  const res  = await fetch('./components/header.html');
  const html = await res.text();
  container.innerHTML = html;
}

/**
 * Lee localStorage y muestra el nombre del usuario en el header.
 */
function mostrarNombreUsuario() {
  const span   = document.getElementById('userName');
  const nombre = localStorage.getItem('usuario_nombre') || 'Fontanero';
  if (span) span.textContent = nombre;
}
