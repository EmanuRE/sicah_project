# Documentación Frontend Administrador (SICAH)

**Ruta base:** `frontend/admin/`

Este frontend corresponde al panel de administración de SICAH. Está construido como una SPA ligera basada en HTML, CSS y JavaScript puro, y su estructura está modularizada en componentes reutilizables.

---

## 1. Estructura de Carpetas y Archivos

```
frontend/admin/
├── assets/                  # Recursos estáticos (imágenes, íconos, etc.)
│   ├── icons/
│   └── images/
│
├── components/             # Componentes HTML reutilizables
│   ├── data-table.html
│   ├── header.html
│   ├── kpi-card.html
│   └── sidebar.html
│
├── css/                    # Hojas de estilo CSS
│   ├── admin.css
│   └── README CSS AND JS.txt
│
├── js/                     # Scripts de interacción
│   ├── admin.js            # Lógica común del panel admin
│   ├── dashboard.js        # Específico para dashboard.html
│   ├── global.js           # Funciones compartidas (tokens, headers, etc.)
│   ├── mapa.js             # Inicialización y eventos del mapa
│   └── reportes.js         # Lógica de filtros y exportación de reportes
│
├── dashboard.html          # Vista principal del panel admin
├── index.html              # Alias de dashboard.html (landing admin)
├── login.html              # Vista de inicio de sesión
├── mapa.html               # Módulo de geolocalización y marcadores
├── perfil.html             # Perfil del usuario logueado
├── reportes.html           # Tabla y exportación de lecturas
│
└── README ADMIN.txt        # Este README general del panel
```

---

## 2. Componentes (HTML)

### `sidebar.html`

* Contiene el menú lateral completo, incluyendo logo, enlaces y logout.
* Es responsive y colapsable.

### `header.html`

* Incluye saludo al usuario, icono de perfil, y dropdown con opciones.
* Se sincroniza con `admin.js` para mostrar el nombre del usuario.

### `kpi-card.html`

* Tarjeta reutilizable para KPIs como "Usuarios", "Contadores", etc.

### `data-table.html`

* Tabla estandarizada para reportes y listados con paginación.

---

## 3. Estilos CSS

### `admin.css`

Contiene estilos globales y modulares:

* Variables CSS y paleta
* Login avanzado
* Sidebar con colapso
* Header fijo
* Grillas, tablas, formularios y botones
* Responsive y media queries

---

## 4. Lógica JavaScript

### `admin.js`

* Toggle sidebar (desktop vs mobile)
* Carga nombre de usuario en el saludo
* Control del dropdown de perfil
* Manejadores de logout

### `global.js`

* Contiene funciones auxiliares:

  * `getHeadersAuth()`
  * `API_BASE_URL`
  * `formatearFecha()` (si aplica)

### `dashboard.js`

* Inicializa KPIs
* Genera gráfico de lecturas por mes con Chart.js
* Llena tabla de últimas lecturas

### `reportes.js`

* Filtros por fecha
* Renderiza resultados
* Exporta a Excel y PDF

### `mapa.js`

* Inicializa Leaflet
* Muestra marcadores por cada lectura
* Permite hacer zoom y ver detalles

---

## 5. Recomendaciones

### Para nuevos módulos (como fontaneros):

* Clonar estructura base (`header`, `sidebar`, `main-content`)
* Conectar `admin.js` para el toggle y perfil
* Crear JS modular propio (`fontaneros.js`)
* Reutilizar clases como `.table-section`, `.btn-primary`, etc.

### Para componentes reutilizables:

* Colocar HTML en `/components` y cargar vía JS si se desea.
* Mantener consistencia en clases y paddings.

---

✅ Sistema listo para escalar.
Todo es responsivo, accesible y modular. Listo para integrar nuevos módulos como **fontanero**, **lecturas**, **usuarios** o **bitácoras**.

Listo para integrarse con el backend Node + MySQL existente.

---
