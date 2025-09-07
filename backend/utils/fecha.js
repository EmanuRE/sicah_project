function ahoraSQL() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleString('es-GT');
}

module.exports = { ahoraSQL, formatearFecha };
