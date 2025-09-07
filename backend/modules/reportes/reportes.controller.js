const { obtenerLecturasFiltradas, obtenerKPIsDashboard } = require('./reportes.utils');
const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');

const exportarLecturasExcel = async (req, res) => {
  const lecturas = await obtenerLecturasFiltradas(req.query);

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Lecturas');

  ws.columns = [
    { header: 'ID', key: 'id', width: 10 },
    { header: 'Contador', key: 'contador_id', width: 15 },
    { header: 'Usuario', key: 'usuario_id', width: 15 },
    { header: 'Valor', key: 'valor', width: 10 },
    { header: 'Fecha', key: 'fecha_toma', width: 20 },
    { header: 'GPS', key: 'gps', width: 25 },
    { header: 'Estado', key: 'estado_sync', width: 10 }
  ];

  lecturas.forEach(l => {
    ws.addRow({
      id: l.id,
      contador_id: l.contador_id,
      usuario_id: l.usuario_id,
      valor: l.valor,
      fecha_toma: l.fecha_toma,
      gps: `${l.gps_lat}, ${l.gps_lng}`,
      estado_sync: l.estado_sync
    });
  });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename=lecturas.xlsx');

  await wb.xlsx.write(res);
  res.end();
};

const exportarAnomaliasPDF = async (req, res) => {
  const lecturas = await obtenerLecturasFiltradas({ anomalias: true });

  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=anomalias.pdf');
  doc.pipe(res);

  doc.fontSize(16).text('Lecturas con anomalías', { align: 'center' });
  doc.moveDown();

  lecturas.forEach(l => {
    doc.fontSize(12).text(`ID: ${l.id}`);
    doc.text(`Contador: ${l.contador_id}`);
    doc.text(`Usuario: ${l.usuario_id}`);
    doc.text(`Valor: ${l.valor} m³`);
    doc.text(`Fecha: ${l.fecha_toma}`);
    doc.text(`Observación: ${l.observacion}`);
    doc.moveDown();
  });

  doc.end();
};

const obtenerKPIs = async (req, res) => {
  const kpis = await obtenerKPIsDashboard();
  res.json(kpis);
};

module.exports = {
  exportarLecturasExcel,
  exportarAnomaliasPDF,
  obtenerKPIs
};
