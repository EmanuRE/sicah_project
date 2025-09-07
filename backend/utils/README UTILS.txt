# 🧰 Módulo UTILS

## 📌 Descripción

La carpeta `utils/` contiene **funciones auxiliares reutilizables** que dan soporte al backend. Estos helpers permiten mantener el código limpio, DRY (Don't Repeat Yourself) y centralizar la lógica común usada por múltiples módulos.

---

## 📁 Estructura recomendada de `/utils/`

utils/
├── jwt.js # Firma y verificación de tokens JWT
├── hash.js # Hash y comparación de contraseñas
├── logger.js # Registro centralizado de logs en consola/archivo
└── fecha.js # Utilidades para fechas y horas


---

### 📄 1. `jwt.js` – Tokens seguros

```js
const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRATION } = require('../config/env');

function generarToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
}

function verificarToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { generarToken, verificarToken };



2. hash.js – Contraseña

const bcrypt = require('bcryptjs');

function hashear(password) {
  return bcrypt.hash(password, 10);
}

function comparar(password, hash) {
  return bcrypt.compare(password, hash);
}

module.exports = { hashear, comparar };


3. logger.js – Consola y debug

function info(msg) {
  console.log(`✅ [INFO] ${new Date().toISOString()} - ${msg}`);
}

function error(msg) {
  console.error(`❌ [ERROR] ${new Date().toISOString()} - ${msg}`);
}

module.exports = { info, error };


 4. fecha.js – Fechas limpias

function ahoraSQL() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleString('es-GT');
}

module.exports = { ahoraSQL, formatearFecha };


¿Por qué usar utils/?

Centraliza la lógica común

Evita duplicar código en cada módulo

Mejora la mantenibilidad y lectura del sistema

Permite hacer pruebas unitarias independientes
