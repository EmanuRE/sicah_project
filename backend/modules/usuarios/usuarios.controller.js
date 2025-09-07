const { listarUsuarios, buscarUsuarioPorId, insertarUsuario, actualizarUsuario, actualizarRol, actualizarEstado } = require('./usuarios.model');
const { hashear } = require('../../utils/hash');

const obtenerUsuarios = async (req, res) => {
  const usuarios = await listarUsuarios();
  res.json(usuarios);
};

const obtenerUsuario = async (req, res) => {
  const usuario = await buscarUsuarioPorId(req.params.id);
  if (!usuario) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json(usuario);
};

const crearUsuario = async (req, res) => {
  const { nombre, email, password, rol } = req.body;
  try {
    const password_hash = await hashear(password);
    const id = await insertarUsuario({ nombre, email, password_hash, rol });
    res.status(201).json({ mensaje: 'Usuario creado', id });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'El correo ya está registrado' });
    }
    console.error('Error al crear usuario:', err);
    res.status(500).json({ mensaje: 'Error interno' });
  }
};

const editarUsuario = async (req, res) => {
  const { nombre, email } = req.body;
  const ok = await actualizarUsuario(req.params.id, { nombre, email });
  if (!ok) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json({ mensaje: 'Usuario actualizado' });
};

const cambiarRol = async (req, res) => {
  const ok = await actualizarRol(req.params.id, req.body.rol);
  if (!ok) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json({ mensaje: 'Rol actualizado' });
};

const cambiarEstado = async (req, res) => {
  const ok = await actualizarEstado(req.params.id, req.body.estado);
  if (!ok) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  res.json({ mensaje: 'Estado actualizado' });
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  editarUsuario,
  cambiarRol,
  cambiarEstado
};
