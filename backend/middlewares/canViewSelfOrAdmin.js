// backend/middlewares/canViewSelfOrAdmin.js

/**
 * Permite el acceso si:
 *  - el usuario es admin, o
 *  - el usuario está pidiendo su propio recurso (req.user.id === req.params.id)
 */
function canViewSelfOrAdmin(req, res, next) {
  const userId = parseInt(req.params.id, 10);
  if (req.user.rol === 'admin' || req.user.id === userId) {
    return next();
  }
  return res.status(403).json({ mensaje: 'Acceso denegado. No puedes ver este usuario.' });
}

module.exports = canViewSelfOrAdmin;
