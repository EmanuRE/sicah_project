USE sicah;

-- Insertar usuario administrador
INSERT INTO usuarios (nombre, email, password_hash, rol, estado)
VALUES (
  'Administrador Principal',
  'admin@sicah.com',
  '$2a$10$T4MHFeiT57jhkYjWzGpo9.SFG0.6lVhD3WtxsncYOITAxSvW1Kvne', -- contraseña: admin123
  'admin',
  'activo'
);

-- Insertar fontanero
INSERT INTO usuarios (nombre, email, password_hash, rol, estado)
VALUES (
  'Mario López',
  'mario@sicah.com',
  '$2a$10$T4MHFeiT57jhkYjWzGpo9.SFG0.6lVhD3WtxsncYOITAxSvW1Kvne', -- contraseña: admin123
  'fontanero',
  'activo'
);

-- Insertar contadores de prueba
INSERT INTO contadores (codigo_unico, propietario_nombre, direccion, gps_lat, gps_lng)
VALUES 
  ('CNT-1001', 'Ana Ramírez', 'Colonia Primavera, Casa 12', 14.6032451, -90.4891452),
  ('CNT-1002', 'Carlos Lima', 'Colonia Primavera, Casa 13', 14.6032907, -90.4891204);
