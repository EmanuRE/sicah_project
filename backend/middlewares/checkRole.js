function checkRole(rolRequerido) {
  return (req, res, next) => {
    if (req.user?.rol !== rolRequerido) {
      return res.status(403).json({ mensaje: 'Acceso denegado. Rol insuficiente' });
    }
    next();
  };
}

module.exports = checkRole;
