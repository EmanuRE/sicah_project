# 🛡️ Módulo MIDDLEWARES

## 📌 Descripción

Los middlewares son funciones que interceptan las peticiones entrantes antes de que lleguen a los controladores. En este sistema, los middlewares permiten

- Validar tokens de sesión (JWT)
- Verificar el rol de usuario (admin o fontanero)
- Validar los datos que llegan en peticiones POSTPUT
- Manejar errores globales de forma uniforme

---

## 📁 Estructura recomendada de `middlewares`


middlewares/
├── verifyToken.js # Autenticación por token JWT
├── checkRole.js # Verificación de rol (admin/fontanero)
├── validateRequest.js # Validación de campos con express-validator
└── errorHandler.js # Captura errores y los devuelve con formato


---

### 📄 1. `verifyToken.js`

Verifica que el `Authorization: Bearer <token>` esté presente y sea válido.

```js
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

function verifyToken(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'Token requerido' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ mensaje: 'Token inválido' });
  }
}

module.exports = verifyToken;



2. checkRole.js

Permite restringir accesos según el rol del usuario (admin, fontanero).


function checkRole(requiredRole) {
  return (req, res, next) => {
    if (req.user.rol !== requiredRole) {
      return res.status(403).json({ mensaje: 'Acceso denegado' });
    }
    next();
  };
}

module.exports = checkRole;


3. validateRequest.js

Middleware genérico para integrar express-validator. Se coloca después de los check() en rutas.

const { validationResult } = require('express-validator');

function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errores: errors.array() });
  }
  next();
}

module.exports = validateRequest;


4. errorHandler.js

Captura cualquier error no controlado y lo devuelve como JSON claro.

function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
}

module.exports = errorHandler;



Ejemplo de uso combinado

const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const checkRole = require('../middlewares/checkRole');

router.get('/usuarios', verifyToken, checkRole('admin'), (req, res) => {
  // solo admins pueden entrar aquí
});





