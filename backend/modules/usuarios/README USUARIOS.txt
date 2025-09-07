# 👥 Módulo USUARIOS

## 📌 Descripción

El módulo `usuarios` gestiona la creación, edición, activación, inactivación y consulta de los usuarios del sistema. Es clave para el control de acceso basado en roles y para la trazabilidad de actividades.

Se maneja de forma centralizada desde el panel de administración y se integra con el módulo `auth` para validar credenciales.

---

## 📁 Estructura del módulo


backend/modules/usuarios/
├── usuarios.routes.js # Define las rutas API relacionadas a usuarios
├── usuarios.controller.js # Lógica para registrar, listar y modificar usuarios
└── usuarios.model.js # Interacción directa con la base de datos (MySQL)


---

## 👤 Estructura de usuario (base de datos)

```sql
usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password_hash TEXT,
  rol ENUM('admin', 'fontanero'),
  estado ENUM('activo', 'inactivo'),
  creado_en DATETIME,
  actualizado_en DATETIME
)


 Funcionalidades del módulo
Crear usuarios nuevos (fontanero o admin)

Editar datos de usuarios existentes

Cambiar rol o estado (activo/inactivo)

Consultar lista de usuarios con filtros

Validar credenciales para login (auth)

Asociar trazabilidad por usuario a logs y lecturas

Endpoints disponibles

| Método | Ruta                       | Descripción                 | Acceso |
| ------ | -------------------------- | --------------------------- | ------ |
| GET    | `/api/usuarios/`           | Listar todos los usuarios   | Admin  |
| GET    | `/api/usuarios/:id`        | Obtener datos de un usuario | Admin  |
| POST   | `/api/usuarios/`           | Crear nuevo usuario         | Admin  |
| PUT    | `/api/usuarios/:id`        | Actualizar usuario          | Admin  |
| PATCH  | `/api/usuarios/:id/rol`    | Cambiar rol de un usuario   | Admin  |
| PATCH  | `/api/usuarios/:id/estado` | Activar/Inactivar usuario   | Admin  |

 Seguridad
Solo los administradores pueden acceder a estas rutas

Se valida token JWT con verifyToken() + rol con checkRole('admin')

Las contraseñas se almacenan encriptadas con bcrypt y no se pueden leer ni editar directamente


 Reglas de negocio
Un usuario inactivo no puede iniciar sesión

No se permite duplicar correos electrónicos

El rol y estado pueden cambiar en cualquier momento desde el panel

Ejemplo de JSON de usuario (sin contraseña)

{
  "id": 7,
  "nombre": "Carlos Lima",
  "email": "carlos@coovicepri.org",
  "rol": "fontanero",
  "estado": "activo",
  "creado_en": "2025-05-11T10:32:00",
  "actualizado_en": "2025-05-11T12:00:00"
}

Roles disponibles

| Rol         | Descripción                                    |
| ----------- | ---------------------------------------------- |
| `admin`     | Acceso total al sistema                        |
| `fontanero` | Solo acceso a la app PWA para toma de lecturas |

Errores comunes manejados

409 → Email ya registrado

403 → Usuario inactivo intentando login

400 → Campos incompletos

404 → Usuario no encontrado

Funciones del controlador clave

crearUsuario(req, res)
obtenerUsuarios(req, res)
editarUsuario(req, res)
cambiarRol(req, res)
cambiarEstado(req, res)

 Integraciones
Módulo auth para login y validación

Módulo logs para registrar cambios

Módulo lecturas para asociación con toma de datos







