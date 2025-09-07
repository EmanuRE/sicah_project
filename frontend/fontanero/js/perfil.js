document.addEventListener('DOMContentLoaded', async () => {
  redirigirSiNoToken();
  await cargarHeader();
  mostrarNombreUsuario();

  try {
    const verRes = await fetch(`${API_BASE_URL}/auth/verify`, { headers: getHeadersAuth() });
    const verData = await verRes.json();
    if (!verData.success) throw new Error('Token inválido');

    const userId = verData.payload.id;

    const usrRes = await fetch(`${API_BASE_URL}/usuarios/${userId}`, { headers: getHeadersAuth() });
    if (!usrRes.ok) throw new Error('No se pudo cargar datos de perfil');
    const usuario = await usrRes.json();

    document.getElementById('profileName').innerText = usuario.nombre;
    document.getElementById('profileEmail').innerText = usuario.email;
    document.getElementById('profileRole').innerText = usuario.rol;
    document.getElementById('profileState').innerText = usuario.estado;
  } catch (err) {
    alert('❌ Error al cargar perfil: ' + err.message);
  }

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'login.html';
  });
});
