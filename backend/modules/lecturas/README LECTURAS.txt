# 📥 Módulo LECTURAS

## 📌 Descripción

El módulo `lecturas` es el núcleo del sistema. Permite registrar, almacenar, sincronizar, auditar y consultar todas las lecturas de contadores de agua tomadas por los fontaneros. Funciona tanto en línea como fuera de línea, y está preparado para escalar masivamente.

Incluye el historial de cambios, validaciones, ubicación GPS, subida de fotos y estado de sincronización.

---

## 📁 Estructura del módulo

backend/modules/lecturas/
├── lecturas.routes.js # Define rutas públicas y protegidas
├── lecturas.controller.js # Lógica para guardar, validar y sincronizar lecturas
└── lecturas.model.js # Consultas SQL para insertar, actualizar y leer datos



---

## 🗃️ Base de datos utilizada

### Tabla `lecturas`

| Campo         | Tipo             | Descripción                                    |
|---------------|------------------|------------------------------------------------|
| `id`          | INT              | ID único (PK)                                  |
| `contador_id` | INT              | FK al contador                                 |
| `usuario_id`  | INT              | FK al fontanero que tomó la lectura            |
| `valor`       | DECIMAL(10,2)    | Valor de lectura en m³                         |
| `foto_url`    | TEXT             | Ruta de la imagen guardada                     |
| `fecha_toma`  | DATETIME         | Fecha y hora de la lectura                     |
| `gps_lat`     | DECIMAL(10,7)    | Latitud                                        |
| `gps_lng`     | DECIMAL(10,7)    | Longitud                                       |
| `observacion` | TEXT             | Comentarios o anomalías detectadas            |
| `estado_sync` | ENUM             | `online` / `offline`                           |
| `origen`      | ENUM             | `manual` / `movil`                             |

### Tabla `lecturas_historial`

Registra cambios sobre lecturas ya tomadas (auditoría).

---

## 🔧 Endpoints disponibles

| Método | Ruta                        | Descripción                                     | Acceso     |
|--------|-----------------------------|-------------------------------------------------|------------|
| GET    | `/api/lecturas/`            | Listar todas las lecturas                       | Admin      |
| GET    | `/api/lecturas/:id`         | Ver detalles de una lectura                     | Admin      |
| POST   | `/api/lecturas/`            | Registrar una nueva lectura (con imagen)        | Fontanero  |
| GET    | `/api/lecturas/por-contador/:id` | Obtener lecturas por contador               | Ambos      |
| GET    | `/api/lecturas/por-usuario/:id`   | Obtener lecturas por fontanero              | Ambos      |

---

## 📂 Estructura de carpetas para fotos

Las fotos se guardan en:


---

## 🗃️ Base de datos utilizada

### Tabla `lecturas`

| Campo         | Tipo             | Descripción                                    |
|---------------|------------------|------------------------------------------------|
| `id`          | INT              | ID único (PK)                                  |
| `contador_id` | INT              | FK al contador                                 |
| `usuario_id`  | INT              | FK al fontanero que tomó la lectura            |
| `valor`       | DECIMAL(10,2)    | Valor de lectura en m³                         |
| `foto_url`    | TEXT             | Ruta de la imagen guardada                     |
| `fecha_toma`  | DATETIME         | Fecha y hora de la lectura                     |
| `gps_lat`     | DECIMAL(10,7)    | Latitud                                        |
| `gps_lng`     | DECIMAL(10,7)    | Longitud                                       |
| `observacion` | TEXT             | Comentarios o anomalías detectadas            |
| `estado_sync` | ENUM             | `online` / `offline`                           |
| `origen`      | ENUM             | `manual` / `movil`                             |

### Tabla `lecturas_historial`

Registra cambios sobre lecturas ya tomadas (auditoría).

---

## 🔧 Endpoints disponibles

| Método | Ruta                        | Descripción                                     | Acceso     |
|--------|-----------------------------|-------------------------------------------------|------------|
| GET    | `/api/lecturas/`            | Listar todas las lecturas                       | Admin      |
| GET    | `/api/lecturas/:id`         | Ver detalles de una lectura                     | Admin      |
| POST   | `/api/lecturas/`            | Registrar una nueva lectura (con imagen)        | Fontanero  |
| GET    | `/api/lecturas/por-contador/:id` | Obtener lecturas por contador               | Ambos      |
| GET    | `/api/lecturas/por-usuario/:id`   | Obtener lecturas por fontanero              | Ambos      |

---

## 📂 Estructura de carpetas para fotos

Las fotos se guardan en:

/backend/uploads/contador_{id}/
├── 2025-05-10_lectura.jpg
└── 2025-05-10_anomalia.jpg


---

## 🧠 Lógica avanzada

- Si la lectura es tomada sin internet:
  - Se guarda localmente en `IndexedDB`
  - El campo `estado_sync = 'offline'`
- Cuando hay conexión:
  - El Service Worker sincroniza automáticamente al backend
  - Se marca como `online` y se elimina de local

---

## 🔒 Seguridad

- Solo usuarios con token JWT válido pueden enviar lecturas
- Validación estricta:
  - El contador debe existir y estar activo
  - El usuario debe tener permisos
  - La imagen debe ser válida (.jpg, .png, tamaño límite)
- Las lecturas no se pueden sobrescribir directamente: se crea un registro en `lecturas_historial` si se edita

---

## 📦 Funciones del controlador clave

```js
registrarLectura(req, res)
listarLecturas(req, res)
obtenerLecturaPorId(req, res)
obtenerPorContador(req, res)
obtenerPorUsuario(req, res)

 Integraciones
Módulo contadores: requiere contador_id

Módulo usuarios: requiere usuario_id

Módulo logs: registra cada lectura y modificación

Módulo reportes: exporta lecturas a Excel/PDF y las usa en KPIs

