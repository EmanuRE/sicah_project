const express = require('express');
const router = express.Router();
const { exportarLecturasExcel, exportarAnomaliasPDF, obtenerKPIs } = require('./reportes.controller');
const verifyToken = require('../../middlewares/verifyToken');
const checkRole = require('../../middlewares/checkRole');

router.use(verifyToken, checkRole('admin'));

router.get('/lecturas', exportarLecturasExcel);
router.get('/anomalias', exportarAnomaliasPDF);
router.get('/dashboard', obtenerKPIs);

module.exports = router;
