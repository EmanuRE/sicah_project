// js/login.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const mensaje = document.getElementById('mensaje');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value.trim();

    try {
      const tokenData = await login(email, password);

      // Verificamos si es fontanero
      if (tokenData.usuario?.rol !== 'fontanero') {
        throw new Error('Acceso denegado. Solo para fontaneros.');
      }

      // Guardamos token y usuario en localStorage (puedes cambiar a IndexedDB si querés)
      localStorage.setItem('token', tokenData.token);
      localStorage.setItem('usuario_id', tokenData.usuario.id);
      localStorage.setItem('usuario_nombre', tokenData.usuario.nombre);

      // Redirigir al panel principal
      window.location.href = 'index.html';
    } catch (err) {
      console.error("❌ Error de login:", err);
      mensaje.textContent = err.message;
    }
  });
});

// Esta función se reutiliza en toda la PWA
async function login(email, password) {
  const res = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!res.ok) {
    if (res.status === 403) {
      throw new Error('Usuario inactivo o sin permisos.');
    }
    throw new Error(data?.mensaje || 'Credenciales incorrectas.');
  }

  return data;
}
