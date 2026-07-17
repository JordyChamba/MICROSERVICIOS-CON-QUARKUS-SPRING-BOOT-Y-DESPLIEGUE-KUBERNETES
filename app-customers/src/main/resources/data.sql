INSERT INTO customers (first_name, last_name, email, phone, address, created_at, version) VALUES
('Ana', 'Gomez', 'ana.gomez@example.com', '0991234567', 'Av. Amazonas N36-50, Quito', NOW(), 1),
('Carlos', 'Morales', 'carlos.morales@example.com', '0987654321', 'Calle Largo 12-34, Guayaquil', NOW(), 1),
('Lia', 'Rodriguez', 'lia.rodriguez@example.com', '0971112233', 'Av. 6 de Diciembre, Quito', NOW(), 1),
('Miguel', 'Sanchez', 'miguel.sanchez@example.com', '0965558877', 'Calle Bolivar 456, Cuenca', NOW(), 1),
('Diana', 'Paredes', 'diana.paredes@example.com', '0954447711', 'Av. Libertad 123, Ambato', NOW(), 1)
ON CONFLICT (email) DO NOTHING;
