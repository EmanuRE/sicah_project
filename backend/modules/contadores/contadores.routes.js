const express = require('express');
const router = express.Router();
const {
  obtenerContadores,
  obtenerContador,
  crearContador,
  editarContador,
  cambiarEstadoContador
} = require('./contadores.controller');

const verifyToken = require('../../middlewares/verifyToken');
const checkRole = require('../../middlewares/checkRole');
const { check } = require('express-validator');
const validateRequest = require('../../middlewares/validateRequest');

// Protegido por JWT + solo admin
router.use(verifyToken, checkRole('admin'));

router.get('/', obtenerContadores);
router.get('/:id', obtenerContador);

router.post('/', [
  check('codigo_unico').notEmpty().withMessage('Código obligatorio'),
  check('gps_lat').isFloat().withMessage('Latitud requerida'),
  check('gps_lng').isFloat().withMessage('Longitud requerida')
], validateRequest, crearContador);

router.put('/:id', [
  check('codigo_unico').notEmpty(),
  check('gps_lat').isFloat(),
  check('gps_lng').isFloat()
], validateRequest, editarContador);

router.patch('/:id/estado', [
  check('estado').isIn(['activo', 'inactivo', 'retirado'])
], validateRequest, cambiarEstadoContador);

module.exports = router;
