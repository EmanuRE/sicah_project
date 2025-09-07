const express = require('express');
const router = express.Router();
const { login, verificarToken } = require('./auth.controller');
const { check } = require('express-validator');
const validateRequest = require('../../middlewares/validateRequest');

router.post('/login', [
  check('email').isEmail().withMessage('Email inválido'),
  check('password').notEmpty().withMessage('La contraseña es obligatoria')
], validateRequest, login);

router.get('/verify', verificarToken);

module.exports = router;
