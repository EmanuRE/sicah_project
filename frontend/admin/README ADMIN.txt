# 🧑‍💼 Panel de Administración - `frontend/admin/`

## 📌 Descripción

Esta carpeta contiene la interfaz web para los **usuarios administradores** del sistema. Está diseñada para ejecutarse en navegadores modernos desde Windows, y permite gestionar usuarios, contadores, lecturas, reportes y mapas interactivos.

El panel se conecta al backend mediante **fetch API** usando tokens JWT. Incluye módulos HTML independientes para diferentes funcionalidades y una estructura modular de `css/` y `js/`.

---

## 📁 Estructura del directorio



frontend/admin/
├── css/ # Estilos personalizados para el panel
│ └── admin.css
├── js/ # Funciones compartidas y scripts específicos
│ └── global.js
├── dashboard.js # Lógica de KPIs y panel principal
├── index.html # Página de inicio del administrador
├── mapa.html # Mapa interactivo de lecturas geolocalizadas
└── reportes.html # Visualización y exportación de reportes


---

## 📄 Archivos clave

### `index.html`
- Página principal tras iniciar sesión como administrador.
- Muestra navegación general y bienvenida.

### `dashboard.js`
- Lógica JS para construir el dashboard.
- Consulta al backend KPIs y resumenes de lecturas.

### `mapa.html`
- Muestra mapa interactivo con Leaflet.js
- Visualiza contadores y lecturas con coordenadas.

### `reportes.html`
- Vista para filtrar lecturas y exportar datos en Excel o PDF.
- Usa `jsPDF` y `SheetJS`.

---

## 📁 css/

### `admin.css`
- Estilos visuales coherentes para el panel completo
- Diseñado con enfoque limpio, profesional y responsivo

---

## 📁 js/

### `global.js`
- Contiene funciones comunes reutilizadas por todas las vistas:
  - Obtener token JWT
  - Construir headers `Authorization`
  - Mostrar alertas simples
  - Formatear fechas
  - Control de sesión

---

## 🔒 Seguridad

- Todas las vistas y scripts requieren que el **token JWT esté almacenado en localStorage**.
- Si no hay token, redirigen al login (implementación en `index.html`).
- Las llamadas `fetch()` siempre llevan encabezado:

```js
headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer ' + localStorage.getItem('token')
}


Dependencias requeridas

Estas librerías deben cargarse desde CDN en cada HTML que las use:

<!-- Leaflet para mapas -->
<link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>

<!-- Chart.js para gráficas -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<!-- SheetJS para Excel -->
<script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>

<!-- jsPDF para exportar PDF -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>




