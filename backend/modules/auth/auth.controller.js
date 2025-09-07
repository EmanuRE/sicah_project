const { validarCredenciales } = require('./auth.model');
const { generarToken, verificarToken: decodificarToken } = require('../../utils/jwt');

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("🟡 Intentando login con:", email);

    const usuario = await validarCredenciales(email, password);

    if (!usuario) {
      console.log("🔴 Usuario no encontrado o contraseña incorrecta");
      return res.status(403).json({ success: false, mensaje: 'Credenciales incorrectas o usuario inactivo' });
    }

    console.log("🟢 Usuario autenticado:", usuario.email, "| Estado:", usuario.estado, "| Rol:", usuario.rol);

    if (usuario.estado !== 'activo') {
      console.log("🔴 Usuario está inactivo");
      return res.status(403).json({ success: false, mensaje: 'Usuario inactivo' });
    }

    const token = generarToken({ id: usuario.id, rol: usuario.rol });
    console.log("✅ Token generado correctamente");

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
    console.error('❌ Error inesperado en login:', err);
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
