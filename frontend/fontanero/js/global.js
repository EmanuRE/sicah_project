// js/global.js

// 👉 Ruta base de tu API REST
const API_BASE_URL = window.location.hostname.includes('localhost')
  ? 'http://localhost:3000/api'
  : 'https://tu-dominio-produccion.com/api'; // <-- cámbialo si lo necesitás

// 👉 Devuelve encabezado con token JWT
function getHeadersAuth() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

// 👉 Redirecciona al login si no hay token en localStorage
function redirigirSiNoToken() {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('⚠️ Token no válido. Inicie sesión nuevamente.');
    window.location.href = 'login.html';
  }
}

// 👉 Formatea fecha y hora a formato legible
function formatearFecha(fechaStr) {
  const fecha = new Date(fechaStr);
  return fecha.toLocaleString('es-GT', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
}

// 👉 Muestra estado actual de conexión
function estadoConexion() {
  return navigator.onLine ? 'Conectado' : 'Desconectado';
}

// 👉 Detectar cambios en estado online/offline
window.addEventListener('online', () => {
  console.log("🟢 Volvió la conexión.");
});
window.addEventListener('offline', () => {
  console.log("🔴 Sin conexión.");
});
