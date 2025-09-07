const {
  listarContadores,
  buscarContadorPorId,
  insertarContador,
  actualizarContador,
  actualizarEstado
} = require('./contadores.model');

const obtenerContadores = async (req, res) => {
  const contadores = await listarContadores();
  res.json(contadores);
};

const obtenerContador = async (req, res) => {
  const contador = await buscarContadorPorId(req.params.id);
  if (!contador) return res.status(404).json({ mensaje: 'Contador no encontrado' });
  res.json(contador);
};

const crearContador = async (req, res) => {
  const datos = req.body;
  try {
    const id = await insertarContador(datos);
    res.status(201).json({ mensaje: 'Contador registrado', id });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'Código único ya registrado' });
    }
    console.error('Error al crear contador:', err);
    res.status(500).json({ mensaje: 'Error interno' });
  }
};

const editarContador = async (req, res) => {
  const ok = await actualizarContador(req.params.id, req.body);
  if (!ok) return res.status(404).json({ mensaje: 'Contador no encontrado' });
  res.json({ mensaje: 'Contador actualizado' });
};

const cambiarEstadoContador = async (req, res) => {
  const ok = await actualizarEstado(req.params.id, req.body.estado);
  if (!ok) return res.status(404).json({ mensaje: 'Contador no encontrado' });
  res.json({ mensaje: 'Estado actualizado' });
};

module.exports = {
  obtenerContadores,
  obtenerContador,
  crearContador,
  editarContador,
  cambiarEstadoContador
};
