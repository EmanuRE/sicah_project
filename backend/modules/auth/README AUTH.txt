# 🔐 Módulo AUTH

## 📌 Descripción

El módulo `auth` gestiona el inicio de sesión, la autenticación de usuarios mediante tokens JWT, y la verificación de permisos de acceso. Es la puerta de entrada al sistema para cualquier usuario (ya sea fontanero o administrador).

Este módulo garantiza que cada interacción con la API esté respaldada por una sesión válida, protegida y trazable.

---

## 📁 Estructura del módulo


backend/modules/auth/
├── auth.routes.js # Define rutas HTTP relacionadas a login/autenticación
├── auth.controller.js # Lógica principal para login, validación y emisión de tokens
└── auth.model.js # Consultas a la base de datos (validación de credenciales)


---

## 🔄 Flujo de autenticación

1. Usuario ingresa email/usuario y contraseña en el frontend.
2. El frontend envía un `POST` a `/api/auth/login`.
3. El backend:
   - Verifica si el usuario existe y está activo.
   - Compara la contraseña usando hash seguro (bcrypt).
   - Si es correcto, genera y devuelve un **token JWT**.
4. El frontend almacena el token (en `localStorage` o `IndexedDB` si está offline).
5. Todas las futuras peticiones a la API se hacen con `Authorization: Bearer <token>`.

---

## 🔐 Seguridad implementada

- Contraseñas **hasheadas con bcrypt**
- Tokens JWT firmados con clave secreta y tiempo de expiración
- Middleware `verifyToken()` para proteger rutas privadas
- Control por rol (ej. `isAdmin`, `isFontanero`) para rutas sensibles

---

## 🔧 Endpoints

| Método | Ruta               | Descripción                            | Acceso     |
|--------|--------------------|----------------------------------------|------------|
| POST   | `/api/auth/login`  | Iniciar sesión y obtener token         | Público    |
| GET    | `/api/auth/verify` | Verifica si el token es válido         | Protegido  |

---

## 🔒 Middleware disponible

- `verifyToken`: verifica que exista un token válido
- `checkRole`: valida el rol del usuario (`admin`, `fontanero`)
- `attachUser`: adjunta el objeto del usuario autenticado a `req.user`

---

## 🛡️ Consideraciones de seguridad

- Se recomienda rotar la clave secreta JWT periódicamente.
- En producción, usar HTTPS siempre para evitar robo de token.
- Tokens deben tener expiración corta (ej. 1h) + refresh opcional.

---

## 📋 Dependencias usadas

- `jsonwebtoken`: para creación y verificación de tokens
- `bcryptjs`: para hashing seguro de contraseñas
- `express-validator`: validación de campos de entrada
- `dotenv`: para gestionar claves y secretos en `.env`

---

## 📌 Variables de entorno requeridas

Archivo: `backend/config/env.js` o `.env`

JWT_SECRET=clave-super-secreta
JWT_EXPIRATION=1h


---

## 🔧 Configuración recomendada de token JWT

```js
jwt.sign(
  { id: usuario.id, rol: usuario.rol },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRATION }
);

Ejemplo de respuesta exitosa

{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": 12,
    "nombre": "Juan Pérez",
    "rol": "fontanero"
  }
}

Notas adicionales
El módulo auth se integra con usuarios.model.js para verificar credenciales.

La respuesta incluye datos mínimos del usuario para renderizar el frontend sin consultar la API de nuevo.

Los tokens se deben enviar en cada request al backend, incluso en modo offline (se almacenan y luego se sincronizan).
