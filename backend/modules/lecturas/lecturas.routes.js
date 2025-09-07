const express = require('express');
const router = express.Router();
const {
  registrarLectura,
  listarLecturas,
  obtenerLecturaPorId,
  obtenerPorContador,
  obtenerPorUsuario
} = require('./lecturas.controller');

const verifyToken = require('../../middlewares/verifyToken');
const { check } = require('express-validator');
const validateRequest = require('../../middlewares/validateRequest');

router.use(verifyToken);

router.get('/', listarLecturas);
router.get('/:id', obtenerLecturaPorId);
router.get('/por-contador/:id', obtenerPorContador);
router.get('/por-usuario/:id', obtenerPorUsuario);

router.post('/', [
  check('contador_id').isInt(),
  check('usuario_id').isInt(),
  check('valor').isFloat(),
  check('gps_lat').isFloat(),
  check('gps_lng').isFloat(),
  check('foto_url').notEmpty(),
  check('estado_sync').isIn(['online', 'offline']),
  check('origen').isIn(['manual', 'movil'])
], validateRequest, registrarLectura);

module.exports = router;
