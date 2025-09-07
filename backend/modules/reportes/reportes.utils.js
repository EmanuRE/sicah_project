const db = require('../../config/db');

const obtenerLecturasFiltradas = async (filtros = {}) => {
  let query = 'SELECT * FROM lecturas';
  const params = [];

  if (filtros.anomalias) {
    query += ' WHERE observacion IS NOT NULL AND observacion != ""';
  }

  const [rows] = await db.query(query, params);
  return rows;
};

const obtenerKPIsDashboard = async () => {
  const [lecturas] = await db.query('SELECT * FROM lecturas');

  const total = lecturas.length;
  const conAnomalias = lecturas.filter(l => l.observacion).length;
  const promedio = lecturas.reduce((acc, l) => acc + Number(l.valor), 0) / total || 0;

  const usuarios = {};
  lecturas.forEach(l => {
    if (!usuarios[l.usuario_id]) usuarios[l.usuario_id] = 0;
    usuarios[l.usuario_id]++;
  });

  return {
    total_lecturas: total,
    con_anomalias: conAnomalias,
    promedio_m3: promedio.toFixed(2),
    por_usuario: usuarios
  };
};

module.exports = {
  obtenerLecturasFiltradas,
  obtenerKPIsDashboard
};
