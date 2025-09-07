const db = require('../../config/db');
const bcrypt = require('bcryptjs');

const validarCredenciales = async (email, password) => {
  const [filas] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
  if (filas.length === 0) return null;

  const usuario = filas[0];

  // ⚠ Verificamos estado directamente en el modelo
  if (usuario.estado !== 'activo') return null;

  const coincide = await bcrypt.compare(password, usuario.password_hash);
  if (!coincide) return null;

  return usuario;
};

module.exports = { validarCredenciales };
