# 💧 sistema_lecturas
**Sistema de Lectura Avanzada de Contadores de Agua Potable**  
Proyecto de titulación de Ingeniería en Sistemas

---

## 🧠 Descripción del proyecto

`sistema_lecturas` es una solución integral para sistematizar la recolección de datos de consumo de agua potable, especialmente en zonas con acceso limitado a internet. El sistema está diseñado para ejecutarse en dispositivos móviles (Android) mediante una PWA para fontaneros y un panel web para administradores desde entornos de escritorio (Windows). 

Su arquitectura modular, uso de tecnologías web modernas y enfoque en trazabilidad permiten una gestión eficiente, segura y escalable de los servicios de lectura de contadores.

---

## ⚙️ Stack tecnológico

- **Frontend fontanero (PWA):** HTML, CSS, JavaScript, IndexedDB, Service Worker, GPS, Cámara
- **Frontend administrador:** HTML, CSS, JS, Chart.js, Leaflet.js, jsPDF, SheetJS
- **Backend:** Node.js + Express
- **Base de datos:** MySQL (ejecutado en XAMPP local)
- **Almacenamiento de fotos:** Local, organizadas por contador
- **Autenticación:** JWT (Json Web Tokens)

---

## 📁 Estructura de carpetas (resumida)

sistema_lecturas/
├── backend/ # API REST modular
├── frontend/ # Vistas separadas por rol (fontanero, admin)
├── database/ # Scripts SQL
├── docs/ # Documentación, diagramas y manuales
└── package.json # Configuración del backend


---

/sistema_lecturas/
│
├── backend/                            # Node.js + MySQL + API REST
│   ├── server.js                       # Inicio del servidor Express
│   ├── config/
│   │   ├── db.js                       # Conexión a MySQL
│   │   └── env.js                      # Variables del entorno
│   ├── middlewares/                   # Auth, validaciones, errores
│   ├── utils/                          # Helpers globales, logger, JWT
│   ├── uploads/
│   │   └── contador_{id}/             # Fotos organizadas por contador
│   └── modules/
│       ├── auth/                      # Login, tokens
│       │   ├── auth.routes.js
│       │   ├── auth.controller.js
│       │   └── auth.model.js
│
│       ├── usuarios/                  # CRUD de usuarios
│       │   ├── usuarios.routes.js
│       │   ├── usuarios.controller.js
│       │   └── usuarios.model.js
│
│       ├── contadores/               # CRUD y asignación
│       │   ├── contadores.routes.js
│       │   ├── contadores.controller.js
│       │   └── contadores.model.js
│
│       ├── lecturas/                 # Lecturas, historial, sincronización
│       │   ├── lecturas.routes.js
│       │   ├── lecturas.controller.js
│       │   └── lecturas.model.js
│
│       ├── reportes/                 # Excel, PDF, KPIs
│       │   ├── reportes.routes.js
│       │   ├── reportes.controller.js
│       │   └── reportes.utils.js
│
│       └── logs/                     # Auditoría y trazabilidad
│           └── logs.controller.js
│
├── frontend/
│   ├── fontanero/                    # App móvil PWA para toma de lecturas
│   │   ├── index.html                # Home para fontanero
│   │   ├── app.js                    # Lógica principal
│   │   ├── service-worker.js         # Offline, cache, sync
│   │   ├── manifest.json             # Instalable en Android
│   │   ├── css/
│   │   ├── js/
│   │   └── offline_db/              # IndexedDB local
│
│   └── admin/                        # Dashboard web para administrador
│       ├── index.html                # Home admin
│       ├── dashboard.js              # Funciones de KPIs y tablas
│       ├── mapa.html                 # Lecturas en mapa
│       ├── reportes.html             # Exportación PDF/Excel
│       ├── css/
│       └── js/
│
├── database/
│   ├── schema.sql                    # Script para crear toda la BD
│   └── seed.sql                      # Datos de prueba (opcional)
│
├── docs/                             # Documentación técnica
│   ├── README.md
│   ├── arquitectura.png              # Diagrama visual
│   └── manual_usuarios.pdf           # Manual para fontanero/admin
│
└── package.json                      # Dependencias del backend


## 🧩 Módulos del sistema

| Módulo        | Descripción                                                                 |
|---------------|-----------------------------------------------------------------------------|
| `auth`        | Lógica de login, emisión de tokens y validación de sesiones por rol        |
| `usuarios`    | Gestión de usuarios del sistema (creación, edición, asignación de roles)   |
| `contadores`  | Registro y gestión de contadores físicos, con código único y ubicación     |
| `lecturas`    | Captura, almacenamiento, sincronización y validación de lecturas de agua   |
| `reportes`    | Generación de reportes en PDF, Excel y visualización gráfica (KPIs)        |
| `logs`        | Trazabilidad de acciones del sistema (quién hizo qué, cuándo y desde dónde)|

---

## 🔄 Flujo general del sistema

1. **Fontanero** inicia sesión desde dispositivo Android (PWA)
2. Visualiza contadores asignados o generales
3. Captura lectura, toma foto, obtiene ubicación GPS
4. Se almacena localmente si no hay internet
5. Al recuperar conexión, la PWA sincroniza automáticamente
6. **Administrador** visualiza todo en el panel:
   - Mapas, tablas, alertas, anomalías
   - Exportación de reportes
   - Historial completo con trazabilidad

---

## 🔐 Roles y permisos

- **Fontanero:**  
  - Ingreso limitado a su módulo  
  - Solo puede ver su historial de lecturas  
  - Puede trabajar offline  
  - No accede a reportes ni administración

- **Administrador:**  
  - Acceso completo al sistema  
  - Gestión de usuarios, contadores y reportes  
  - Visualización en tiempo real y panel de control

---

## 📦 Requisitos del sistema

- XAMPP con MySQL activo
- Node.js LTS instalado
- Navegador moderno (Chrome recomendado)
- Acceso a cámara y GPS en el móvil para la PWA

---

## 🧰 Instalación local

1. Clonar el repositorio
2. Instalar dependencias del backend:
   ```bash
   cd backend
   npm install

Importar database/schema.sql a tu servidor MySQL local (XAMPP)

Iniciar el servidor:

node server.js

Abrir frontend/fontanero/index.html desde un dispositivo Android
o frontend/admin/index.html desde Windows


Germy Emanuel Ruiz Esquivel
Proyecto de Graduación – Ingeniería en Sistemas
Universidad Mariano Gálvez de Guatemala


