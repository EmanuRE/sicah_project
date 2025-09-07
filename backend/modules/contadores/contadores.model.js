const db = require('../../config/db');

const listarContadores = async () => {
  const [rows] = await db.query('SELECT * FROM contadores');
  return rows;
};

const buscarContadorPorId = async (id) => {
  const [rows] = await db.query('SELECT * FROM contadores WHERE id = ?', [id]);
  return rows[0] || null;
};

const insertarContador = async ({ codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng }) => {
  const [result] = await db.query(
    'INSERT INTO contadores (codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng) VALUES (?, ?, ?, ?, ?)',
    [codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng]
  );
  return result.insertId;
};

const actualizarContador = async (id, { codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng }) => {
  const [result] = await db.query(
    'UPDATE contadores SET codigo_unico = ?, propietario_nombre = ?, direccion = ?, gps_lat = ?, gps_lng = ? WHERE id = ?',
    [codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng, id]
  );
  return result.affectedRows > 0;
};

const actualizarEstado = async (id, estado) => {
  const [result] = await db.query(
    'UPDATE contadores SET estado = ? WHERE id = ?',
    [estado, id]
  );
  return result.affectedRows > 0;
};

module.exports = {
  listarContadores,
  buscarContadorPorId,
  insertarContador,
  actualizarContador,
  actualizarEstado
};
