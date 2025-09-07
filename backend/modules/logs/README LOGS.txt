# 📜 Módulo LOGS

## 📌 Descripción

El módulo `logs` registra todas las acciones críticas realizadas en el sistema. Permite llevar una **bitácora detallada de quién hizo qué, cuándo y desde dónde**, lo cual es indispensable para auditoría, soporte, seguridad y trazabilidad.

Este módulo actúa como una caja negra del sistema, útil para el administrador y para análisis posteriores.

---

## 📁 Estructura del módulo


backend/modules/logs/
└── logs.controller.js # Registro e inyección de logs en la base de datos



---

## 🗃️ Estructura de base de datos

```sql
logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,                        -- FK al usuario que hizo la acción
  accion VARCHAR(100),                  -- Ej: 'crear_lectura', 'login_fallido'
  detalle TEXT,                         -- Detalle técnico o texto extra
  ip VARCHAR(45),                       -- IP del cliente
  dispositivo TEXT,                     -- user-agent o tipo de dispositivo
  fecha DATETIME                        -- Marca temporal
)


lujo general
Cada vez que un usuario realiza una acción crítica (crear lectura, editar contador, login), el backend llama a registrarLog(...).

Se guarda el ID del usuario, la acción, detalles adicionales, IP y dispositivo.

El panel de administración puede consultar estos logs para auditoría.


 Acciones recomendadas para registrar

| Acción           | Cuándo se usa                             |
| ---------------- | ----------------------------------------- |
| `login_ok`       | Login exitoso                             |
| `login_fallido`  | Login con credenciales incorrectas        |
| `crear_lectura`  | Cuando se sube una lectura nueva          |
| `editar_usuario` | Admin edita a un usuario                  |
| `sync_lecturas`  | PWA sincroniza lecturas offline           |
| `cambio_estado`  | Cambio de estado en usuarios o contadores |

🔧 Función principal

async function registrarLog({
  usuario_id,
  accion,
  detalle = '',
  ip = '',
  dispositivo = ''
})


Este helper puede llamarse desde cualquier módulo (auth, lecturas, etc).

Ejemplo de registro

{
  "usuario_id": 12,
  "accion": "crear_lectura",
  "detalle": "Lectura tomada para contador 143, valor: 52.1 m3",
  "ip": "192.168.1.56",
  "dispositivo": "Mozilla/5.0 (Android 11; SM-A107M)...",
  "fecha": "2025-05-11T13:52:04"
}


 Seguridad

Los logs no se pueden eliminar ni modificar desde el frontend

Acceso solo permitido a administradores

Puede incluir eventos offline que luego se sincronizan



