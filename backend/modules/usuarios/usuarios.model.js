const db = require('../../config/db');

const listarUsuarios = async () => {
  const [rows] = await db.query('SELECT id, nombre, email, rol, estado, creado_en, actualizado_en FROM usuarios');
  return rows;
};

const buscarUsuarioPorId = async (id) => {
  const [rows] = await db.query('SELECT id, nombre, email, rol, estado, creado_en, actualizado_en FROM usuarios WHERE id = ?', [id]);
  return rows[0] || null;
};

const insertarUsuario = async ({ nombre, email, password_hash, rol }) => {
  const [result] = await db.query(
    'INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES (?, ?, ?, ?)',
    [nombre, email, password_hash, rol]
  );
  return result.insertId;
};

const actualizarUsuario = async (id, { nombre, email }) => {
  const [result] = await db.query('UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?', [nombre, email, id]);
  return result.affectedRows > 0;
};

const actualizarRol = async (id, rol) => {
  const [result] = await db.query('UPDATE usuarios SET rol = ? WHERE id = ?', [rol, id]);
  return result.affectedRows > 0;
};

const actualizarEstado = async (id, estado) => {
  const [result] = await db.query('UPDATE usuarios SET estado = ? WHERE id = ?', [estado, id]);
  return result.affectedRows > 0;
};

module.exports = {
  listarUsuarios,
  buscarUsuarioPorId,
  insertarUsuario,
  actualizarUsuario,
  actualizarRol,
  actualizarEstado
};
