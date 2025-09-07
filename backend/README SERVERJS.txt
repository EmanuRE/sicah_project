// backend/server.js

// ─────────────────────────────────────────────────────────────────────────────
// 📦 DEPENDENCIAS BÁSICAS
// ─────────────────────────────────────────────────────────────────────────────
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

// Configuración
const { PORT } = require('./config/env');
const db = require('./config/db');

// Middlewares personalizados
const errorHandler = require('./middlewares/errorHandler');

// Rutas
const authRoutes = require('./modules/auth/auth.routes');
const usuarioRoutes = require('./modules/usuarios/usuarios.routes');
const contadorRoutes = require('./modules/contadores/contadores.routes');
const lecturaRoutes = require('./modules/lecturas/lecturas.routes');
const reporteRoutes = require('./modules/reportes/reportes.routes');

// ─────────────────────────────────────────────────────────────────────────────
// 🚀 INICIALIZACIÓN
// ─────────────────────────────────────────────────────────────────────────────
const app = express();

// Seguridad y logs
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Carpeta estática para fotos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ─────────────────────────────────────────────────────────────────────────────
// 🧩 RUTAS PRINCIPALES
// ─────────────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/contadores', contadorRoutes);
app.use('/api/lecturas', lecturaRoutes);
app.use('/api/reportes', reporteRoutes);

// Middleware global de errores
app.use(errorHandler);

// ─────────────────────────────────────────────────────────────────────────────
// 📡 INICIO DEL SERVIDOR + PRUEBA DE CONEXIÓN A BD
// ─────────────────────────────────────────────────────────────────────────────
db.getConnection()
  .then(conn => {
    console.log('✅ Conexión a MySQL exitosa.');
    conn.release();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Error de conexión a la base de datos:', err.message);
    process.exit(1);
  });

¿Qué hace este archivo?


| Sección               | Función principal                                         |
| --------------------- | --------------------------------------------------------- |
| `helmet()`, `cors()`  | Seguridad y acceso desde frontend                         |
| `morgan()`            | Logs HTTP para desarrollo                                 |
| `express.json()`      | Permite leer JSON en peticiones                           |
| `/uploads`            | Sirve imágenes y fotos directamente desde URL             |
| `app.use('/api/...')` | Monta cada módulo de rutas por prefijo `/api/`            |
| `errorHandler`        | Captura cualquier error y lo muestra como JSON controlado |
| `db.getConnection()`  | Valida la conexión antes de levantar el servidor          |

