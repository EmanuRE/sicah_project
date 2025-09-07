# 🔢 Módulo CONTADORES

## 📌 Descripción

El módulo `contadores` administra los dispositivos físicos instalados en cada vivienda o negocio para medir el consumo de agua. Cada contador tiene un **código único físico** y puede estar **asociado a una ubicación geográfica**, a un usuario (propietario) y a un conjunto de lecturas.

Este módulo permite al administrador:
- Crear, editar y consultar contadores
- Asignarlos a zonas o fontaneros (en caso de rutas)
- Gestionar su estado y metadatos
- Visualizarlos en mapas y listados

---

## 📁 Estructura del módulo

backend/modules/contadores/
├── contadores.routes.js # Define las rutas HTTP
├── contadores.controller.js # Lógica de creación y edición
└── contadores.model.js # Interacción directa con MySQL



---

## 💾 Estructura de base de datos

```sql
contadores (
  id INT PRIMARY KEY AUTO_INCREMENT,
  codigo_unico VARCHAR(50) UNIQUE,     -- Código físico
  propietario_nombre VARCHAR(100),
  direccion TEXT,
  gps_lat DECIMAL(10, 7),
  gps_lng DECIMAL(10, 7),
  estado ENUM('activo', 'inactivo', 'retirado'),
  creado_en DATETIME,
  actualizado_en DATETIME
)


Funcionalidades clave
Registro de contadores nuevos con coordenadas GPS

Edición de información y estado

Asociación con lecturas pasadas

Organización por carpeta de fotos: /uploads/contador_{id}/

Posibilidad de agregar campo de observaciones o número de ruta

Consulta desde mapas o filtros por zona


Endpoints disponibles

| Método | Ruta                         | Descripción                       | Acceso |
| ------ | ---------------------------- | --------------------------------- | ------ |
| GET    | `/api/contadores/`           | Listar todos los contadores       | Admin  |
| GET    | `/api/contadores/:id`        | Ver detalles de un contador       | Admin  |
| POST   | `/api/contadores/`           | Crear un nuevo contador           | Admin  |
| PUT    | `/api/contadores/:id`        | Editar información de un contador | Admin  |
| PATCH  | `/api/contadores/:id/estado` | Cambiar estado del contador       | Admin  |

Geolocalización
Cada contador puede tener asignada su ubicación GPS exacta. Esto permite:

Visualizarlos en un mapa en el panel admin

Validar que las lecturas se tomen en el lugar correcto

Auditar el trabajo de campo


Organización de fotos

Cada contador tiene una carpeta asignada donde se guardan fotos por fecha:

/uploads/
└── contador_134/
    ├── 2025-05-10_lectura1.jpg
    ├── 2025-05-11_anomalia.jpg

Ejemplo de JSON de un contador

{
  "id": 134,
  "codigo_unico": "CNT-245768",
  "propietario_nombre": "Sofía Hernández",
  "direccion": "Colonia Eterna Primavera, Casa 42",
  "gps_lat": 14.5063214,
  "gps_lng": -90.5897432,
  "estado": "activo",
  "creado_en": "2025-05-01T10:00:00"
}


Errores manejados
409 → Código único duplicado

404 → Contador no encontrado

400 → Campos obligatorios faltantes


Funciones del controlador clave

crearContador(req, res)
obtenerContadores(req, res)
editarContador(req, res)
cambiarEstadoContador(req, res)



