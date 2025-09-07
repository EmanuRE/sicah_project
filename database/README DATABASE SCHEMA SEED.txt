schema.sql

-- Base de datos
CREATE DATABASE IF NOT EXISTS sistema_lecturas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sistema_lecturas;

-- Usuarios (admins y fontaneros)
CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  rol ENUM('admin', 'fontanero') NOT NULL,
  estado ENUM('activo', 'inactivo') DEFAULT 'activo',
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contadores de agua
CREATE TABLE contadores (
  id INT PRIMARY KEY AUTO_INCREMENT,
  codigo_unico VARCHAR(50) UNIQUE NOT NULL,
  propietario_nombre VARCHAR(100),
  direccion TEXT,
  gps_lat DECIMAL(10,7),
  gps_lng DECIMAL(10,7),
  estado ENUM('activo', 'inactivo', 'retirado') DEFAULT 'activo',
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Lecturas tomadas por fontaneros
CREATE TABLE lecturas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  contador_id INT NOT NULL,
  usuario_id INT NOT NULL,
  valor DECIMAL(10,2) NOT NULL,
  foto_url TEXT,
  fecha_toma DATETIME DEFAULT CURRENT_TIMESTAMP,
  gps_lat DECIMAL(10,7),
  gps_lng DECIMAL(10,7),
  observacion TEXT,
  estado_sync ENUM('online', 'offline') DEFAULT 'online',
  origen ENUM('manual', 'movil') DEFAULT 'movil',
  FOREIGN KEY (contador_id) REFERENCES contadores(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Historial de lecturas modificadas (auditoría)
CREATE TABLE lecturas_historial (
  id INT PRIMARY KEY AUTO_INCREMENT,
  lectura_original_id INT,
  contador_id INT,
  usuario_id INT,
  valor DECIMAL(10,2),
  foto_url TEXT,
  fecha_toma DATETIME,
  gps_lat DECIMAL(10,7),
  gps_lng DECIMAL(10,7),
  observacion TEXT,
  modificado_por INT,
  modificado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Logs del sistema
CREATE TABLE logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,
  accion VARCHAR(100),
  detalle TEXT,
  ip VARCHAR(45),
  dispositivo TEXT,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);


seed.sql (datos de prueba)

USE sistema_lecturas;

-- Usuario administrador
INSERT INTO usuarios (nombre, email, password_hash, rol, estado)
VALUES (
  'Administrador Principal',
  'admin@sistema.com',
  '$2a$10$T4MHFeiT57jhkYjWzGpo9.SFG0.6lVhD3WtxsncYOITAxSvW1Kvne',  -- contraseña: admin123
  'admin',
  'activo'
);

-- Usuario fontanero
INSERT INTO usuarios (nombre, email, password_hash, rol, estado)
VALUES (
  'Mario López',
  'mario@agua.com',
  '$2a$10$T4MHFeiT57jhkYjWzGpo9.SFG0.6lVhD3WtxsncYOITAxSvW1Kvne',  -- contraseña: admin123
  'fontanero',
  'activo'
);

-- Contadores de ejemplo
INSERT INTO contadores (codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng)
VALUES 
  ('CNT-1001', 'Ana Ramírez', 'Colonia Primavera, Casa 12', 14.6032451, -90.4891452),
  ('CNT-1002', 'Carlos Lima', 'Colonia Primavera, Casa 13', 14.6032907, -90.4891204);


Podrás iniciar sesión como:

admin@sistema.com → contraseña: admin123

mario@agua.com → contraseña: admin123



