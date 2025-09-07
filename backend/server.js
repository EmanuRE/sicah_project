const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const { PORT } = require('./config/env');
const db = require('./config/db');

const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./modules/auth/auth.routes');
const usuarioRoutes = require('./modules/usuarios/usuarios.routes');
const contadorRoutes = require('./modules/contadores/contadores.routes');
const lecturaRoutes = require('./modules/lecturas/lecturas.routes');
const reporteRoutes = require('./modules/reportes/reportes.routes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/contadores', contadorRoutes);
app.use('/api/lecturas', lecturaRoutes);
app.use('/api/reportes', reporteRoutes);

app.use(errorHandler);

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
