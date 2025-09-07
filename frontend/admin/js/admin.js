// frontend/admin/js/admin.js
// Lógica de interacción para el panel Admin
// Fecha: 13/05/2025

document.addEventListener('DOMContentLoaded', () => {
  const sidebarToggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');

  // 1) Toggle Sidebar (colapsar/expandir en desktop, abrir/cerrar en móvil)
  sidebarToggleBtn.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      // en móvil desliza el sidebar dentro/fuera
      sidebar.classList.toggle('open');
    } else {
      // en desktop colapsa ancho
      sidebar.classList.toggle('collapsed');
      // actualiza la variable CSS para header y main
      const newWidth = sidebar.classList.contains('collapsed') ? '80px' : '240px';
      document.documentElement.style.setProperty('--sidebar-width', newWidth);
    }
  });

  // 2) Cargar nombre de usuario y mostrar saludo
  (async function initGreeting() {
    try {
      // Verificamos token y obtenemos payload
      const ver = await fetch(`${API_BASE_URL}/auth/verify`, {
        headers: getHeadersAuth()
      });
      const verData = await ver.json();
      if (!verData.success) throw new Error();

      // Fetch de datos completos del usuario
      const usr = await fetch(`${API_BASE_URL}/usuarios/${verData.payload.id}`, {
        headers: getHeadersAuth()
      });
      const usuario = await usr.json();

      // Inyectar nombre en el saludo
      document.getElementById('userName').innerText = usuario.nombre;
    } catch {
      console.warn('No se pudo obtener nombre de usuario');
    }
  })();

  // 3) Dropdown de Perfil
  const profileBtn = document.getElementById('profileBtn');
  const profileMenu = document.getElementById('profileMenu');
  profileBtn.addEventListener('click', e => {
    e.stopPropagation();
    profileMenu.classList.toggle('show');
  });
  document.addEventListener('click', () => {
    profileMenu.classList.remove('show');
  });

  // 4) Logout en ambos botones (sidebar y dropdown)
  document.querySelectorAll('#logoutBtn, #logoutBtnFooter')
    .forEach(btn => btn.addEventListener('click', e => {
      e.preventDefault();
      localStorage.removeItem('token');
      window.location.href = 'login.html';
    }));
});
