const { buscarUsuarioPorEmail } = require('./auth.model');
const { comparar } = require('../../utils/hash');
const { generarToken, verificarToken: decodificarToken } = require('../../utils/jwt');
const { registrarLog } = require('../logs/logs.controller');

const login = async (req, res) => {
  const { email, password } = req.body;
  const ip = req.ip;
  const dispositivo = req.headers['user-agent'];

  try {
    const usuario = await buscarUsuarioPorEmail(email);
    if (!usuario || usuario.estado !== 'activo') {
      await registrarLog({
        usuario_id: null,
        accion: 'login_fallido',
        detalle: `Intento con email: ${email}`,
        ip,
        dispositivo
      });

      return res.status(403).json({ success: false, mensaje: 'Usuario no válido o inactivo' });
    }

    const passwordValido = await comparar(password, usuario.password_hash);
    if (!passwordValido) {
      await registrarLog({
        usuario_id: usuario.id,
        accion: 'login_fallido',
        detalle: 'Contraseña incorrecta',
        ip,
        dispositivo
      });

      return res.status(403).json({ success: false, mensaje: 'Credenciales incorrectas' });
    }

    const token = generarToken({ id: usuario.id, rol: usuario.rol });

    await registrarLog({
      usuario_id: usuario.id,
      accion: 'login_ok',
      detalle: 'Inicio de sesión exitoso',
      ip,
      dispositivo
    });

    res.json({
      success: true,
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        rol: usuario.rol
      }
    });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ success: false, mensaje: 'Error interno del servidor' });
  }
};

const verificarToken = (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ success: false, mensaje: 'Token requerido' });

    const token = authHeader.split(' ')[1];
    const payload = decodificarToken(token);

    res.json({ success: true, payload });
  } catch (err) {
    res.status(403).json({ success: false, mensaje: 'Token inválido o expirado' });
  }
};

module.exports = { login, verificarToken };
