const {
  insertarLectura,
  listarTodas,
  buscarPorId,
  buscarPorContador,
  buscarPorUsuario
} = require('./lecturas.model');

const registrarLectura = async (req, res) => {
  try {
    const id = await insertarLectura(req.body);
    res.status(201).json({ mensaje: 'Lectura registrada', id });
  } catch (err) {
    console.error('Error al registrar lectura:', err);
    res.status(500).json({ mensaje: 'Error interno' });
  }
};

const listarLecturas = async (req, res) => {
  const lecturas = await listarTodas();
  res.json(lecturas);
};

const obtenerLecturaPorId = async (req, res) => {
  const lectura = await buscarPorId(req.params.id);
  if (!lectura) return res.status(404).json({ mensaje: 'Lectura no encontrada' });
  res.json(lectura);
};

const obtenerPorContador = async (req, res) => {
  const datos = await buscarPorContador(req.params.id);
  res.json(datos);
};

const obtenerPorUsuario = async (req, res) => {
  const datos = await buscarPorUsuario(req.params.id);
  res.json(datos);
};

module.exports = {
  registrarLectura,
  listarLecturas,
  obtenerLecturaPorId,
  obtenerPorContador,
  obtenerPorUsuario
};
