# ⚙️ Módulo CONFIG

## 📌 Descripción

El módulo `config` centraliza toda la **configuración del sistema**, incluyendo:

- Conexión a la base de datos MySQL
- Variables de entorno (clave JWT, puertos, etc.)
- Configuración escalable para producción/desarrollo
- Separación clara entre lógica y datos sensibles

Este módulo se importa desde todos los componentes del backend, por lo que debe ser **estable, seguro y desacoplado del resto del código**.

---

## 📁 Estructura del módulo


backend/config/
├── db.js # Configura y exporta la conexión MySQL
└── env.js # Carga y exporta variables de entorno



---

## 🔌 db.js – Conexión a MySQL

Este archivo inicializa y exporta una **conexión persistente** a la base de datos `sistema_lecturas`, usando el paquete `mysql2`.

```js
const mysql = require('mysql2/promise');
const { DB_HOST, DB_USER, DB_PASS, DB_NAME } = require('./env');

const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;



env.js – Variables de entorno
Este archivo centraliza valores sensibles, idealmente cargados desde .env. Se exportan como constantes para usarlos en toda la app.

require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASS: process.env.DB_PASS || '',
  DB_NAME: process.env.DB_NAME || 'sistema_lecturas',
  JWT_SECRET: process.env.JWT_SECRET || 'clave-predeterminada',
  JWT_EXPIRATION: process.env.JWT_EXPIRATION || '1h'
};


Recomendaciones de seguridad
Nunca subir .env a Git (agregarlo a .gitignore)

En producción, definir variables directamente en el entorno del servidor

Validar conexión con try/catch en server.js al iniciar


Prueba de conexión sugerida

const db = require('./config/db');

db.getConnection()
  .then(conn => {
    console.log("✅ Conexión a MySQL exitosa");
    conn.release();
  })
  .catch(err => {
    console.error("❌ Error al conectar a MySQL:", err);
    process.exit(1);
  });

Dependencias utilizadas
mysql2 → Cliente de MySQL compatible con Promises

dotenv → Carga de variables desde archivo .env

 Ejemplo de .env en desarrollo

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=sistema_lecturas
JWT_SECRET=mi_clave_super_secreta
JWT_EXPIRATION=1h







