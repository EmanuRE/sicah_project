const db = require('../../config/db');

const insertarLectura = async ({ contador_id, usuario_id, valor, foto_url, fecha_toma, gps_lat, gps_lng, observacion, estado_sync, origen }) => {
  const [result] = await db.query(
    `INSERT INTO lecturas 
      (contador_id, usuario_id, valor, foto_url, fecha_toma, gps_lat, gps_lng, observacion, estado_sync, origen)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [contador_id, usuario_id, valor, foto_url, fecha_toma, gps_lat, gps_lng, observacion, estado_sync, origen]
  );
  return result.insertId;
};

const listarTodas = async () => {
  const [rows] = await db.query('SELECT * FROM lecturas ORDER BY fecha_toma DESC');
  return rows;
};

const buscarPorId = async (id) => {
  const [rows] = await db.query('SELECT * FROM lecturas WHERE id = ?', [id]);
  return rows[0] || null;
};

const buscarPorContador = async (contador_id) => {
  const [rows] = await db.query('SELECT * FROM lecturas WHERE contador_id = ? ORDER BY fecha_toma DESC', [contador_id]);
  return rows;
};

const buscarPorUsuario = async (usuario_id) => {
  const [rows] = await db.query('SELECT * FROM lecturas WHERE usuario_id = ? ORDER BY fecha_toma DESC', [usuario_id]);
  return rows;
};

module.exports = {
  insertarLectura,
  listarTodas,
  buscarPorId,
  buscarPorContador,
  buscarPorUsuario
};
