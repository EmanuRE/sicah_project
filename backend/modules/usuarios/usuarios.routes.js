const express = require('express');
const router = express.Router();
const {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  editarUsuario,
  cambiarRol,
  cambiarEstado
} = require('./usuarios.controller');

const verifyToken      = require('../../middlewares/verifyToken');
const checkRole        = require('../../middlewares/checkRole');
const canViewSelfOrAdmin = require('../../middlewares/canViewSelfOrAdmin');
const { check }        = require('express-validator');
const validateRequest  = require('../../middlewares/validateRequest');

// 1) Todas las rutas requieren token
router.use(verifyToken);

// 2) Listar TODOS los usuarios → solo admin
router.get('/', checkRole('admin'), obtenerUsuarios);

// 3) Ver UN usuario → admin o el propio fontanero
router.get('/:id', canViewSelfOrAdmin, obtenerUsuario);

// 4) Crear/editar/rol/estado → solo admin
router.post(
  '/',
  checkRole('admin'),
  [
    check('nombre').notEmpty().withMessage('Nombre obligatorio'),
    check('email').isEmail().withMessage('Email inválido'),
    check('password').isLength({ min: 6 }).withMessage('Contraseña mínima 6 caracteres'),
    check('rol').isIn(['admin', 'fontanero']).withMessage('Rol no válido')
  ],
  validateRequest,
  crearUsuario
);

router.put(
  '/:id',
  checkRole('admin'),
  [
    check('nombre').notEmpty(),
    check('email').isEmail()
  ],
  validateRequest,
  editarUsuario
);

router.patch(
  '/:id/rol',
  checkRole('admin'),
  [ check('rol').isIn(['admin', 'fontanero']) ],
  validateRequest,
  cambiarRol
);

router.patch(
  '/:id/estado',
  checkRole('admin'),
  [ check('estado').isIn(['activo', 'inactivo']) ],
  validateRequest,
  cambiarEstado
);

module.exports = router;
