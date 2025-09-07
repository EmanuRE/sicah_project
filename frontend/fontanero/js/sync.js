// js/sync.js

async function iniciarSincronizacion() {
  const token = localStorage.getItem('token');
  if (!token) {
    console.warn('⚠️ No hay token para sincronizar.');
    return;
  }

  const lecturas = await indexedDBLecturas.getAll();
  let exitosas = 0;

  for (const lectura of lecturas) {
    try {
      const res = await fetch('http://localhost:3000/api/lecturas', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...lectura,
          foto_url: lectura.foto_base64
        })
      });

      if (res.ok) {
        await indexedDBLecturas.delete(lectura.id);
        exitosas++;
      }
    } catch (err) {
      console.error('❌ Error al sincronizar lectura ID:', lectura.id, err);
    }
  }

  if (exitosas > 0) {
    alert(`✅ ${exitosas} lectura${exitosas > 1 ? 's' : ''} sincronizada${exitosas > 1 ? 's' : ''}`);
  }

  // Actualizar estado visual
  if (typeof actualizarEstadoConexion === 'function') actualizarEstadoConexion();
  if (typeof contarLecturasPendientes === 'function') contarLecturasPendientes();
}
